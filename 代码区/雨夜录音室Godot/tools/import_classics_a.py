"""Rebuild four classic theme excerpts from retained Mutopia MIDI/LilyPond.

Run with Python 3 from any directory. Source bytes are never modified. Selection
and one explicitly documented alternative-ending edit are deterministic.
"""
from __future__ import annotations

import copy
import json
from pathlib import Path

from classic_score_pipeline import (read_midi, midi_metadata, make_bars,
    extract_section, source_harmony, build_patterns, write_bundle, sha256)

PROJECT = Path(__file__).resolve().parents[1]
CONFIGS = [
    {"id": "fur-elise", "name": "致爱丽丝", "composer": "Ludwig van Beethoven", "catalog": 931,
     "bpm": 72, "key": "A 小调", "meter": [3, 8], "pulse_steps": 2, "pickup": .5,
     "bars_per_section": 4, "style": "lyrical", "titles": ["轻声问候", "未完的回信", "窗边絮语", "微光回旋", "再次呼唤"],
     "typesetter": "Stelios Samelis", "edition": "Breitkopf & Härtel, 1888",
     "written_tempo": "Poco moto; LilyPond quarter = 72",
     "selection": "Complete up: staff (MIDI track 1), retaining every pitch and chord. Skip first alternative ending source ticks [4224,4608); directly take the second ending for an unrepeated opening theme. This is an explicitly edited excerpt, not a full performance.",
     "source_lines": "source.ly:39-55; partial eighth at line 46; first/second alternatives at line 49."},
    {"id": "turkish-march", "name": "土耳其进行曲", "composer": "Wolfgang Amadeus Mozart", "catalog": 108,
     "bpm": 120, "key": "A 小调", "meter": [2, 4], "pulse_steps": 4, "pickup": 1,
     "bars_per_section": 4, "style": "march", "titles": ["踮步登场", "清脆脚步", "旋转回廊", "行进回声", "主题归来"],
     "typesetter": "Rune Zedeler and Chris Sawer", "edition": "Source edition identified as IMSLP by Mutopia",
     "written_tempo": "No numeric MIDI tempo in source; exported MIDI defaults to quarter = 60. Game excerpt deliberately adapts to quarter = 120.",
     "selection": "Complete right staff (MIDI track 1) including simultaneous chord notes and all MIDI-rendered grace notes. No highest-note reduction. First quarter-note pickup retained; the unexpanded source's closing and following pickup half-bars are paired into complete performed 2/4 bars.",
     "source_lines": "lilypond/KV331_3_RondoAllaTurcaNotes.ly:33-67,262-267; partial quarter at line 265. Main score sets 2/4 at line 29."},
    {"id": "clair-de-lune", "name": "月光", "composer": "Claude Debussy", "catalog": 1778,
     "bpm": 60, "key": "D♭ 大调", "meter": [9, 8], "pulse_steps": 6, "pickup": 0,
     "bars_per_section": 2, "style": "impressionist", "titles": ["月光初现", "水面轻颤", "夜色低语", "柔光渐落", "月影重现"],
     "typesetter": "Keith O'Hara", "edition": "E. Fromont, Paris, 1905",
     "written_tempo": "Andante très expressif; no numeric MIDI tempo; source MIDI quarter = 60, retained. Rubato not reconstructed from a recording.",
     "selection": "Opening printed bars 1-10 only. Complete upper staff (MIDI track 1), including right-hand inner-voice dyads/ties. Restore the first-bar right-hand cross-staff F4/Ab4 at source tick 192 from track 2; source.ly line 58 gives an eighth duration (192 ticks), while the MIDI merges these pitches with the sustained left hand (1536 ticks). All other lower-staff accompaniment is excluded from the fixed theme. Source bar 9 cross-staff notation has been compared against both tracks; upper events correspond to the right-hand theme; no entire lower staff is mixed in.",
     "source_lines": "source.ly:54-109; four parallelMusic voices are rhUpRed/rhDownGreen/lhUpBlue/lhDownGrey. Line 58 is the first cross-staff phrase. Lines 98-109 explicitly mark bar 9 and its return."},
    {"id": "the-entertainer", "name": "演艺人", "composer": "Scott Joplin", "catalog": 263,
     "bpm": 72, "key": "C 大调", "meter": [2, 4], "pulse_steps": 4, "pickup": 0,
     "bars_per_section": 4, "style": "ragtime", "titles": ["舞台开场", "招牌切分", "轻快步伐", "俏皮转身", "聚光谢幕"],
     "typesetter": "Chris Sawer; 2015 overhaul by Simon Albrecht", "edition": "Reproduction of original 1902 edition",
     "written_tempo": "Not fast; MIDI quarter = 72",
     "selection": "Introduction and first strain: performed/source printed bars 1-20 before the first repeat returns. Upper staff MIDI track 1, removing left-hand octave doubling in intro bar 1 (keep pitches >=79), plus the five explicitly cross-staff right-hand notes in bars 3-4 from track 2. All complete right-hand chords and source syncopated/tied durations retained. Lower-staff bass/chords remain player-controlled accompaniment.",
     "source_lines": "source.ly:34-79; right-hand cross-staff intro at lines 46-47; source MIDI uses unfoldRepeats at lines 389-391, excerpt ends before return."},
]


def edit_fur_elise(midi: dict) -> dict:
    result = copy.deepcopy(midi)
    cut_left, cut_right = 4224, 4608
    for track in result["tracks"]:
        kept = []
        for note in track["notes"]:
            left, right = note["tick"], note["tick"] + note["duration_ticks"]
            if cut_left <= left < cut_right:
                continue
            # Verified chosen cut has no note crossing either edge.
            assert not (left < cut_left < right) and not (left < cut_right < right)
            note["original_tick"] = left
            note["original_duration_ticks"] = note["duration_ticks"]
            if left >= cut_right: note["tick"] -= cut_right - cut_left
            kept.append(note)
        track["notes"] = kept
    return result


def original_fur_tick(tick: int, is_end: bool = False) -> int:
    return tick + (384 if tick > 4224 or (tick == 4224 and not is_end) else 0)


def copy_cross_staff(midi: dict, section: dict, specs: list[tuple[int, int, int | None]], reason: str) -> None:
    source_tracks = extract_section(midi, [2], section["source_start_tick"], section["source_end_tick"],
                                    [{k: b[k] for k in ("source_bar", "source_start_tick", "source_end_tick", "meter", "pickup")} for b in section["bar_map"]])
    for tick, pitch, duration_ticks in specs:
        found = [n for n in source_tracks["melody"] if n["source_tick"] == tick and n["pitch"] == pitch]
        assert len(found) == 1, (tick, pitch, "cross-staff source missing/ambiguous")
        note = found[0]
        if duration_ticks is not None:
            note["duration"] = duration_ticks * 4 / midi["ppq"]
            note["adapted_duration_ticks"] = duration_ticks
        note["voice_selection_reason"] = reason
        section["melody"].append(note)
    section["melody"].sort(key=lambda n: (n["step"], n["pitch"], n["source_track"]))


def build(config: dict) -> tuple[dict, dict]:
    song_id = config["id"]
    folder = PROJECT / "third_party/music" / song_id
    source = read_midi(folder / "source.mid")
    source_meta = midi_metadata(source)
    assert source_meta["meters"][0]["meter"] == config["meter"]
    raw_bpm = source_meta["tempos"][0]["quarter_bpm"]
    assert abs(raw_bpm - (60 if song_id in ("turkish-march", "clair-de-lune") else 72)) < .001
    midi = edit_fur_elise(source) if song_id == "fur-elise" else source
    ppq = midi["ppq"]
    all_bars = make_bars(ppq, config["meter"], config["bars_per_section"] * 5, config["pickup"])
    sections = []
    for index in range(5):
        start = index * config["bars_per_section"] + (1 if config["pickup"] and index else 0)
        stop = (index + 1) * config["bars_per_section"] + (1 if config["pickup"] else 0)
        bars = all_bars[start:stop]
        section = extract_section(midi, [1], bars[0]["source_start_tick"], bars[-1]["source_end_tick"], bars)
        section.update({"id": f"{song_id}-{index+1}", "name": config["titles"][index]})
        if index == 0 and song_id == "clair-de-lune":
            copy_cross_staff(midi, section, [(192, 65, 192), (192, 68, 192)],
                "Right-hand rhUpRed cross-staff dyad, source.ly:58; MIDI tie duration includes simultaneous LH and is split at RH octave transfer.")
        if index == 0 and song_id == "the-entertainer":
            section["melody"] = [n for n in section["melody"] if n["source_tick"] >= 768 or n["pitch"] >= 79]
            copy_cross_staff(midi, section, [(1824,57,None),(2016,59,None),(2112,57,None),(2208,56,None),(2304,55,None)],
                "Right-hand top voice crosses to down staff in intro bars 3-4; source.ly:46-47, lower octave LH excluded.")
        harmony = source_harmony(midi, [2], section, config["pulse_steps"], [1])
        section["harmony_source"] = harmony
        section["harmony"] = ["/".join(str(p) for p in w["pitches"]) for w in harmony]
        section["patterns"] = build_patterns(section, harmony, config["style"], config["pulse_steps"])
        section["performance_start_tick"] = section["source_start_tick"]
        section["performance_end_tick"] = section["source_end_tick"]
        if song_id == "fur-elise":
            for bar in section["bar_map"]:
                bar["performance_start_tick"] = bar["source_start_tick"]
                bar["performance_end_tick"] = bar["source_end_tick"]
                bar["source_start_tick"] = original_fur_tick(bar["source_start_tick"])
                bar["source_end_tick"] = original_fur_tick(bar["source_end_tick"], True)
            left, right = section["performance_start_tick"], section["performance_end_tick"]
            section["source_ranges"] = ([{"start_tick": original_fur_tick(left), "end_tick": 4224}, {"start_tick": 4608, "end_tick": original_fur_tick(right, True)}]
                if left < 4224 < right else [{"start_tick": original_fur_tick(left), "end_tick": original_fur_tick(right, True)}])
            section["source_start_tick"] = section["source_ranges"][0]["start_tick"]
            section["source_end_tick"] = section["source_ranges"][-1]["end_tick"]
        else:
            section["source_ranges"] = [{"start_tick": section["source_start_tick"], "end_tick": section["source_end_tick"]}]
        sections.append(section)
    score = {"schema_version": 1, "song_id": song_id, "bpm": config["bpm"], "meter": config["meter"],
        "steps_per_beat": 4, "pulse_steps": config["pulse_steps"],
        "source": {"catalog_url": f"https://www.mutopiaproject.org/cgibin/piece-info.cgi?id={config['catalog']}",
            "title": config["name"], "composer": config["composer"], "typesetter": config["typesetter"],
            "edition": config["edition"], "license": "Public Domain", "license_url": "https://www.mutopiaproject.org/legal.html#publicdomain",
            "midi_sha256": sha256(folder / "source.mid"), "source_midi_quarter_bpm": raw_bpm,
            "written_tempo": config["written_tempo"], "part": config["selection"], "lilypond_evidence": config["source_lines"],
            "bar_mapping_kind": "Performed source excerpt bars; explicit pickup is bar 0. Fur Elise removes first ending; all raw note ticks remain auditable.",
            "source_ppq": ppq, "source_metadata": source_meta},
        "adaptation": {"tempo_bpm": config["bpm"], "tempo_unit": "quarter_note", "melody_gate": 1,
            "description": "Five contiguous performed sections, theme excerpt (not complete work). Source pitches/durations retained except explicit cross-staff split in Clair de lune. Twelve source-harmony, meter-aware arranged accompaniment patterns per section; no sampled recordings.",
            "selection": config["selection"],
            "removed_source_ranges": [{"start_tick":4224,"end_tick":4608,"reason":"Omit first alternative ending; unrepeated route directly uses second ending."}] if song_id=="fur-elise" else [],
            "accompaniment_method": "Pulse pitch pools taken from source lower staff, falling back to same-bar upper staff only during empty/unaccompanied material. Bass/keys octave placement is arranged; no chord qualities or melody are fabricated. Percussion follows real bar_map and compound-meter pulse groups."},
        "sections": sections}
    seconds = sum(s["steps"] for s in sections) * 60 / config["bpm"] / 4
    metadata = {"id": song_id, "name": config["name"], "subtitle": f"主题节选 · {config['meter'][0]}/{config['meter'][1]} · {config['bpm']} BPM",
        "status": "playable_prototype", "bpm": config["bpm"], "meter": config["meter"], "key": config["key"],
        "target": 900, "steps_per_beat": 4, "pulse_steps": config["pulse_steps"],
        "score_provider": "MusicScore", "score_file": f"res://content/scores/{song_id}.json",
        "description": f"{config['name']}五段主题节选，约{seconds:.1f}秒；主旋律据公共领域数字谱转录，伴奏为游戏改编。",
        "attribution": f"{config['composer']}; Mutopia Project #{config['catalog']}; {config['typesetter']}; Public Domain edition. Theme excerpt and accompaniment adaptation by Rainy Night Records project.",
        "license_url": score["source"]["license_url"], "credits_path": f"res://third_party/music/{song_id}/CREDITS.txt",
        "sections": [{k: s[k] for k in ("id", "name", "bars", "steps", "source_bars", "bar_map")} for s in sections]}
    credits = f"""{config['name']} — {config['composer']}
Public-domain composition and Mutopia digital edition.
Catalog: {score['source']['catalog_url']}
Edition: {config['edition']}
Typesetter/maintainer: {config['typesetter']}
Edition license: Public Domain (as stated by Mutopia source page and LilyPond header).
License evidence: {score['source']['license_url']} (retained locally as license.html).
Original source files and download URLs/SHA-256: source-manifest.json.
This package uses symbolic score data, not a third-party recorded performance or sample.

EXCERPT / VOICE SELECTION
{config['selection']}
LilyPond evidence: {config['source_lines']}
Tempo: {config['written_tempo']}
Runtime tempo: quarter={config['bpm']}; original source MIDI quarter={raw_bpm:.9f}.
Meter: {config['meter'][0]}/{config['meter'][1]}; initial pickup: {config['pickup']} quarter notes.
This is an arranged theme excerpt, not the full work and not an authentic historical performance.
The three instruments' four patterns use source-derived pitch pools and the work's own meter.
Arrangement/extraction changes: transcription-report.json and source_ranges in runtime score.
Rebuild: python tools/import_classics_a.py
Runtime: content/scores/{song_id}.json
Validation: python tools/test_classics_a.py
"""
    (folder / "CREDITS.txt").write_text(credits, encoding="utf8")
    report = write_bundle(score, metadata, folder, PROJECT)
    return metadata, report


def main() -> None:
    metadata, reports = [], []
    for config in CONFIGS:
        meta, report = build(config)
        metadata.append(meta)
        reports.append(report)
        print(json.dumps(report, ensure_ascii=False))
    (PROJECT / "content/classic_catalog_a.json").write_text(json.dumps({"schema_version":1,"songs":metadata}, ensure_ascii=False, indent=2)+"\n",encoding="utf8")
    out = PROJECT / "verification/music/classics-a-import-report.json"
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(json.dumps({"songs":reports,"audio_listening_review":"Not performed; source/numeric checks only."},ensure_ascii=False,indent=2)+"\n",encoding="utf8")


if __name__ == "__main__":
    main()
