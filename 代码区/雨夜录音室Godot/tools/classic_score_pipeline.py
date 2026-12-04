"""Offline public-domain score tools; ticks are source evidence, steps = quarter/4.

No recorded performances, transposition-by-memory, or fixed 4/4 accompaniment.
Runtime JSON remains compatible with MusicScore's melody/patterns schema.
"""
from __future__ import annotations

import hashlib
import json
import math
from pathlib import Path
from import_canon_score import read_midi, sha256

ROLES = ("drums", "bass", "keys")


def midi_metadata(midi: dict) -> dict:
    tempos, meters, keys = [], [], []
    for track in midi["tracks"]:
        for item in track["metadata"]:
            raw = bytes.fromhex(item["hex"])
            if item["type"] == 81:
                tempos.append({"tick": item["tick"], "quarter_bpm": 60_000_000 / int.from_bytes(raw, "big"), "microseconds_per_quarter": int.from_bytes(raw, "big")})
            elif item["type"] == 88:
                meters.append({"tick": item["tick"], "meter": [raw[0], 2 ** raw[1]]})
            elif item["type"] == 89:
                keys.append({"tick": item["tick"], "sharps": int.from_bytes(raw[:1], "big", signed=True), "minor": bool(raw[1]), "track": track["id"]})
    return {"ppq": midi["ppq"], "tempos": sorted(tempos, key=lambda x: x["tick"]), "meters": sorted(meters, key=lambda x: x["tick"]), "keys": keys}


def make_bars(ppq: int, meter: list[int], count: int, pickup_quarters: float = 0,
              start_tick: int = 0, first_bar: int = 1) -> list[dict]:
    """Explicit performed-score bars. A pickup is bar 0, never a padded full bar.

    For repeat/endings that re-pair partial bars, supply explicit bars instead.
    """
    bars, tick = [], start_tick
    if pickup_quarters:
        length = round(pickup_quarters * ppq)
        bars.append({"source_bar": 0, "source_start_tick": tick, "source_end_tick": tick + length, "meter": meter, "pickup": True})
        tick += length
    length = round(ppq * meter[0] * 4 / meter[1])
    for number in range(first_bar, first_bar + count):
        bars.append({"source_bar": number, "source_start_tick": tick, "source_end_tick": tick + length, "meter": meter, "pickup": False})
        tick += length
    return bars


def extract_section(midi: dict, track_ids: list[int], start_tick: int, end_tick: int,
                    bars: list[dict], polyphony: str = "all", gate: float = 1.0) -> dict:
    """Retain exact pitches and rational onset/duration; clip only section edges.

    `all` preserves complete selected staff polyphony including ties. `top` is
    an explicit optional reduction, never the default. Every note is auditable.
    """
    ppq = midi["ppq"]
    bar_map = [{**bar, "start_step": (bar["source_start_tick"] - start_tick) * 4 / ppq,
                "length_steps": (bar["source_end_tick"] - bar["source_start_tick"]) * 4 / ppq} for bar in bars]
    notes = []
    for track_id in track_ids:
        for source in midi["tracks"][track_id]["notes"]:
            left, right = source["tick"], source["tick"] + source["duration_ticks"]
            if right <= start_tick or left >= end_tick:
                continue
            clipped_left, clipped_right = max(left, start_tick), min(right, end_tick)
            if clipped_right <= clipped_left:
                continue
            bar = next((b for b in bars if b["source_start_tick"] <= max(left, start_tick) < b["source_end_tick"]), bars[-1])
            duration = (clipped_right - clipped_left) * 4 / ppq
            notes.append({"step": (clipped_left - start_tick) * 4 / ppq, "duration": duration * gate,
                          "pitch": source["pitch"], "velocity": round(source["velocity"] / 127 * .82, 6), "drum": "",
                          "source_tick": source.get("original_tick", left), "source_duration_ticks": source.get("original_duration_ticks", source["duration_ticks"]),
                          "source_duration": source.get("original_duration_ticks", source["duration_ticks"]) * 4 / ppq, "source_track": track_id,
                          "performance_tick": left,
                          "source_channel": source["channel"], "source_bar": bar["source_bar"],
                          "tie_from_previous": left < start_tick, "tie_to_next": right > end_tick,
                          "clipped_source_duration": duration})
    notes.sort(key=lambda n: (n["step"], n["pitch"], n["source_track"]))
    if polyphony == "top":
        highest = {}
        for note in notes:
            if note["step"] not in highest or highest[note["step"]]["pitch"] < note["pitch"]:
                highest[note["step"]] = note
        notes = list(highest.values())
    elif polyphony != "all":
        raise ValueError("Unknown voice-selection rule")
    return {"bars": len(bars), "steps": (end_tick - start_tick) * 4 / ppq,
            "source_bars": [bars[0]["source_bar"], bars[-1]["source_bar"]],
            "source_start_tick": start_tick, "source_end_tick": end_tick,
            "bar_map": bar_map, "melody": notes}


def source_harmony(midi: dict, track_ids: list[int], section: dict,
                   pulse_steps: float, fallback_track_ids: list[int] | None = None) -> list[dict]:
    """Source-derived accompaniment pitch pools, one pulse per real bar group.

    Active/starting lower-staff notes are used, then the containing bar, then
    explicitly supplied fallback staff (e.g. unaccompanied intro). No guessed
    major/minor chord is inserted. Pool/root evidence is kept in runtime JSON.
    """
    ppq, start = midi["ppq"], section["source_start_tick"]
    source_notes = [(t, n) for t in track_ids for n in midi["tracks"][t]["notes"]]
    fallback = [(t, n) for t in (fallback_track_ids or track_ids) for n in midi["tracks"][t]["notes"]]
    windows = []
    for bar in section["bar_map"]:
        cursor, bar_end = bar["start_step"], bar["start_step"] + bar["length_steps"]
        while cursor < bar_end - 1e-8:
            stop = min(cursor + pulse_steps, bar_end)
            tick, end_tick = start + cursor * ppq / 4, start + stop * ppq / 4
            overlap = lambda n, a, b: n["tick"] < b and n["tick"] + n["duration_ticks"] > a
            selected = [(t, n) for t, n in source_notes if overlap(n, tick, end_tick)]
            rule = "lower_staff_active_in_pulse"
            if not selected:
                selected = [(t, n) for t, n in source_notes if overlap(n, bar["source_start_tick"], bar["source_end_tick"])]
                rule = "lower_staff_same_bar"
            if not selected:
                selected = [(t, n) for t, n in fallback if overlap(n, bar["source_start_tick"], bar["source_end_tick"])]
                rule = "explicit_fallback_staff_same_bar"
            if not selected:
                # A fully silent pickup/bar stays silent in pitched patterns.
                cursor = stop
                continue
            selected.sort(key=lambda pair: (pair[1]["tick"], pair[1]["pitch"]))
            first_tick = min(n["tick"] for _, n in selected)
            root = min(n["pitch"] for _, n in selected if n["tick"] == first_tick)
            pitches = sorted({n["pitch"] for _, n in selected})
            windows.append({"step": cursor, "duration": stop - cursor, "root": root,
                            "pitches": pitches, "source_rule": rule,
                            "source_notes": [{"track": t, "tick": n.get("original_tick", n["tick"]), "performance_tick": n["tick"], "pitch": n["pitch"], "duration_ticks": n.get("original_duration_ticks", n["duration_ticks"])} for t, n in selected]})
            cursor = stop
    return windows


def build_patterns(section: dict, harmony: list[dict], style: str = "lyrical",
                   pulse_steps: float = 4) -> dict:
    """12 distinct meter-aware arranged textures using *only* source pitch PCs.

    drums: pulse / offbeat / sparse / closing fill; bass: pedal / broken / offbeat
    / answer; keys: sustained / flowing / response / syncopated. Their positions
    scale with each real bar and pulse, including incomplete/pickup bars.
    """
    out = {role: [[] for _ in range(4)] for role in ROLES}
    softness = {"impressionist": .48, "lyrical": .65, "march": .95, "ragtime": .85, "waltz": .65, "baroque": .8}.get(style, .75)
    def add(role, pattern, step, duration, pitch, velocity, drum=""):
        if step < 0 or step >= section["steps"] - 1e-9 or duration <= 0:
            return
        out[role][pattern].append({"step": round(step, 8), "duration": round(min(duration, section["steps"] - step), 8), "pitch": int(pitch), "velocity": round(velocity, 6), "drum": drum})
    def hit(pattern, step, duration, kind, vel):
        add("drums", pattern, step, duration, {"kick": 36, "snare": 38, "hat": 42, "tom": 45}[kind], vel * softness, kind)
    for bar_index, bar in enumerate(section["bar_map"]):
        base, length = bar["start_step"], bar["length_steps"]
        pulses = [base + n * pulse_steps for n in range(math.ceil(length / pulse_steps))]
        for i, step in enumerate(pulses):
            room = min(pulse_steps, base + length - step)
            hit(0, step, min(.8, room), "kick" if i == 0 else "hat", .68 if i == 0 else .34)
            hit(1, step + room * .5, room * .2, "hat", .48)
            if i == 0: hit(1, step, min(1, room), "kick", .6)
            if i == len(pulses) - 1: hit(1, step, min(.65, room), "snare", .42)
            if i == 0: hit(2, step, min(1.6, room), "kick", .76)
            if i == len(pulses) - 1 and i > 0: hit(2, step + room * .5, min(.7, room * .4), "tom", .42)
            if bar_index == len(section["bar_map"]) - 1:
                for j in range(3): hit(3, step + room * j / 3, room * .22, "tom" if j == 2 else "snare", .3 + .12 * j)
            else:
                hit(3, step, min(.6, room), "kick" if i == 0 else "hat", .63 if i == 0 else .26)
    for i, h in enumerate(harmony):
        step, length = h["step"], h["duration"]
        root = int(h["root"])
        while root < 36: root += 12
        while root > 55: root -= 12
        pcs = sorted({p % 12 for p in h["pitches"]})
        # Compact middle register voicing; every pitch class exists in the source.
        tones = sorted(60 + pc for pc in pcs)[:4]
        if not tones: continue
        alternate = tones[-1]
        while alternate > 55: alternate -= 12
        add("bass", 0, step, length * .9, root, .59)
        add("bass", 1, step, length * .42, root, .57)
        add("bass", 1, step + length * .5, length * .42, alternate, .48)
        add("bass", 2, step + length * .5, length * .38, root, .59)
        add("bass", 3, step + length * .25, length * .28, alternate, .49)
        add("bass", 3, step + length * .75, length * .22, root + 12, .43)
        for tone in tones:
            add("keys", 0, step, length * .95, tone, .25 * softness)
            add("keys", 3, step + length * .5, length * .25, tone, .32 * softness)
        divisions = 3 if pulse_steps == 6 else 2
        for j in range(divisions):
            add("keys", 1, step + length * j / divisions, length / divisions * .84, tones[(i + j) % len(tones)], .38 * softness)
        # Sparse high response; every second pulse, and always at least one.
        if i % 2 == 0:
            add("keys", 2, step + length * .66, length * .30, tones[-1] + 12, .39 * softness)
    for role in ROLES:
        for pattern in out[role]: pattern.sort(key=lambda n: (n["step"], n["pitch"]))
    return out


def validate_score(score: dict) -> dict:
    assert len(score["sections"]) == 5
    assert score["steps_per_beat"] == 4 and score["bpm"] > 0
    count = 0
    previous = None
    for s in score["sections"]:
        assert s["melody"], "Empty source melody"
        if previous is not None: assert previous == s["source_start_tick"], "Non-contiguous source excerpt"
        previous = s["source_end_tick"]
        assert abs(sum(b["length_steps"] for b in s["bar_map"]) - s["steps"]) < 1e-6
        for role in ROLES:
            patterns = s["patterns"][role]
            assert len(patterns) == 4 and all(patterns)
            assert len({json.dumps(p, sort_keys=True) for p in patterns}) == 4, (s["id"], role, "duplicate patterns")
        for layer in [s["melody"]] + [p for r in ROLES for p in s["patterns"][r]]:
            for note in layer:
                assert all(math.isfinite(note[k]) for k in ("step", "duration", "pitch", "velocity"))
                assert 0 <= note["step"] < s["steps"] and note["duration"] > 0
                assert note["step"] + note["duration"] <= s["steps"] + 1e-6
                assert 0 <= note["pitch"] <= 127 and 0 < note["velocity"] <= 1
                count += 1
    return {"song_id": score["song_id"], "sections": 5, "notes_checked": count,
            "quarter_bpm": score["bpm"], "seconds": sum(s["steps"] for s in score["sections"]) * 60 / score["bpm"] / 4}


def write_bundle(score: dict, metadata: dict, source_dir: Path, project: Path | None = None) -> dict:
    project = project or Path(__file__).resolve().parents[1]
    report = validate_score(score)
    target = project / "content/scores" / (score["song_id"] + ".json")
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(score, ensure_ascii=False, indent=2) + "\n", encoding="utf8")
    report["score_sha256"] = sha256(target)
    (source_dir / "transcription-report.json").write_text(json.dumps({**report, "metadata": metadata, "source": score["source"], "adaptation": score.get("adaptation", {}), "source_ranges": [{k: s[k] for k in ("id", "source_start_tick", "source_end_tick", "bar_map")} for s in score["sections"]]}, ensure_ascii=False, indent=2) + "\n", encoding="utf8")
    return report
