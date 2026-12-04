"""Reproducible score import. Reads a licensed MIDI score, never a recording.

The source and SHA-256 are retained beside the runtime data. No third-party Python
packages are required. MIDI ticks stay rational until converted to 16th-note steps.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import struct
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[1]
SOURCE = PROJECT / "third_party/music/canon-in-d/mutopia-2047"
HARMONY = ["D", "A", "Bm", "F#m", "G", "D", "G", "A"] * 2
ROOTS = [50, 45, 47, 42, 43, 38, 43, 45] * 2
TONES = {"D": [62, 66, 69], "A": [61, 64, 69], "Bm": [62, 66, 71],
         "F#m": [61, 66, 69], "G": [62, 67, 71]}


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def add_note(notes: list, step: float, duration: float, pitch: int,
             velocity: float, drum: str = "") -> None:
    if step < 0 or step >= 64:
        return
    notes.append({"step": step, "duration": min(duration, 64 - step),
                  "pitch": pitch, "velocity": velocity, "drum": drum})


def accompaniment(role: str, pattern: int, melody: list) -> list:
    """The same twelve rhythm identities, reharmonised at each source bass beat."""
    notes = []
    for bar in range(4):
        base = bar * 16
        def hit(step, drum, velocity, duration=1):
            add_note(notes, base + step, duration,
                     {"kick": 36, "snare": 38, "tom": 45, "hat": 42}[drum], velocity, drum)
        def pitched(step, duration, kind="root", velocity=.68):
            when = base + step
            chord_index = int(when // 4)
            root = ROOTS[chord_index]
            chord = HARMONY[chord_index]
            pitch = root + {"root": 0, "third": 3 if chord.endswith("m") else 4,
                            "fifth": 7, "octave": 12}[kind]
            add_note(notes, when, min(duration, 4 - when % 4), pitch, velocity)
        if role == "drums":
            if pattern == 0:
                for step in [0, 8]: hit(step, "kick", .83, 1.5)
                for step in [4, 12]: hit(step, "snare", .61)
                for step in range(0, 16, 2): hit(step, "hat", .27 if step % 4 == 0 else .39, .6)
            elif pattern == 1:
                for step in [0, 7, 10]: hit(step, "kick", .75, 1.5)
                for step in [4, 12]: hit(step, "snare", .58)
                hit(11, "snare", .22, .65)
                for step in [0, 2, 3, 6, 8, 10, 11, 14]: hit(step, "hat", .46 if step % 4 == 2 else .24, .5)
            elif pattern == 2:
                hit(0, "kick", .91, 2)
                if bar % 2: hit(14, "kick", .6, 1.5)
                hit(8, "snare", .75, 1.5)
                for step in [0, 4, 8, 12]: hit(step, "hat", .3, .8)
            elif bar < 3:
                for step in [0, 6]: hit(step, "kick", .83, 1.5)
                hit(8, "snare", .65)
                for step in [2, 6, 10]: hit(step, "hat", .33, .6)
            else:
                hit(0, "kick", .86, 1.5)
                hit(8, "kick", .72, 1.5)
                for index, step in enumerate([4, 6, 8, 9, 10, 11]): hit(step, "snare", .35 + index * .07, .65)
                for index, step in enumerate([12, 13, 14, 15]): hit(step, "tom", .56 + index * .08, .9)
                for step in [0, 2, 4, 6]: hit(step, "hat", .3, .5)
        elif role == "bass":
            if pattern == 0:
                for step in [0, 4, 8, 12]: pitched(step, 3.7, velocity=.79)
            elif pattern == 1:
                for step in range(0, 16, 2): pitched(step, 1.7, "root" if step % 4 == 0 else "fifth")
            elif pattern == 2:
                for index, step in enumerate([2, 6, 10, 14]): pitched(step, 1.35, "fifth" if index % 2 else "root", .77)
            else:
                for step, duration, kind in [(4, 2.6, "fifth"), (9, 1.5, "octave"), (12, 3, "third")]:
                    pitched(step, duration, kind)
        else:
            if pattern in (0, 3):
                for step in ([0, 4, 8, 12] if pattern == 0 else [2, 6, 10, 14]):
                    for pitch in TONES[HARMONY[(base + step) // 4]]:
                        add_note(notes, base + step, 3.8 if pattern == 0 else 1.25, pitch, .36 if pattern == 0 else .34)
            elif pattern == 1:
                for index, tone in enumerate([0, 1, 2, 1, 0, 2, 1, 2]):
                    step = index * 2
                    pitch = TONES[HARMONY[(base + step) // 4]][tone] + (12 if index >= 4 else 0)
                    add_note(notes, base + step, 1.7, pitch, .43)
            else:
                # Select real articulation/rest gaps; never score a nonexistent note.
                active = [n for n in melody if base <= n["step"] < base + 16]
                gaps, cursor = [], float(base)
                for note in active:
                    if note["step"] > cursor:
                        gaps.append((cursor, note["step"] - cursor))
                    cursor = max(cursor, note["step"] + note["duration"])
                if cursor < base + 16: gaps.append((cursor, base + 16 - cursor))
                gaps.sort(key=lambda pair: (-pair[1], -pair[0]))
                for index, (step, duration) in enumerate(sorted(gaps[:2])):
                    tones = TONES[HARMONY[min(15, int(step // 4))]]
                    add_note(notes, step, min(3, duration), tones[1 if index else 2] + 12, .52 if index else .6)
    return sorted(notes, key=lambda n: (n["step"], n["pitch"]))


def vlq(data: bytes, pos: int) -> tuple[int, int]:
    value = 0
    for _ in range(4):
        byte = data[pos]
        pos += 1
        value = (value << 7) | (byte & 127)
        if byte < 128:
            return value, pos
    raise ValueError("Invalid MIDI variable-length value")


def read_midi(path: Path) -> dict:
    data = path.read_bytes()
    if data[:4] != b"MThd":
        raise ValueError("Not a Standard MIDI file")
    length, fmt, count, ppq = struct.unpack(">IHHH", data[4:14])
    if ppq & 0x8000 or fmt not in (0, 1):
        raise ValueError("Only PPQ synchronous MIDI scores are supported")
    pos, tracks = 8 + length, []
    for track_id in range(count):
        assert data[pos:pos + 4] == b"MTrk"
        length = struct.unpack(">I", data[pos + 4:pos + 8])[0]
        payload = data[pos + 8:pos + 8 + length]
        pos += 8 + length
        tick, cursor, running = 0, 0, None
        notes, pending, metadata = [], {}, []
        while cursor < len(payload):
            delta, cursor = vlq(payload, cursor)
            tick += delta
            status = payload[cursor]
            if status & 0x80:
                cursor += 1
                if status < 0xF0:
                    running = status
            else:
                if running is None:
                    raise ValueError("Missing running status")
                status = running
            if status == 0xFF:
                meta = payload[cursor]
                cursor += 1
                size, cursor = vlq(payload, cursor)
                value = payload[cursor:cursor + size]
                cursor += size
                metadata.append({"tick": tick, "type": meta, "hex": value.hex(),
                                 "text": value.decode("utf-8", errors="replace") if meta <= 9 else ""})
            elif status in (0xF0, 0xF7):
                size, cursor = vlq(payload, cursor)
                cursor += size
                running = None
            else:
                family, channel = status >> 4, status & 15
                size = 1 if family in (12, 13) else 2
                params = payload[cursor:cursor + size]
                cursor += size
                if family == 9 and params[1] > 0:
                    key = (channel, params[0])
                    if key in pending:
                        raise ValueError("Overlapping equal-pitch note")
                    pending[key] = (tick, params[1])
                elif family == 8 or (family == 9 and params[1] == 0):
                    key = (channel, params[0])
                    if key not in pending:
                        raise ValueError("Note-off without note-on")
                    start, velocity = pending.pop(key)
                    notes.append({"tick": start, "duration_ticks": tick - start,
                                  "pitch": params[0], "velocity": velocity, "channel": channel})
        if pending:
            raise ValueError("Unclosed score notes")
        tracks.append({"id": track_id, "notes": sorted(notes, key=lambda n: (n["tick"], n["pitch"])),
                       "metadata": metadata, "end_tick": tick})
    return {"format": fmt, "ppq": ppq, "tracks": tracks}


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--inspect", action="store_true")
    args = parser.parse_args()
    violin = read_midi(SOURCE / "midi/violin_one_part.mid")
    bass = read_midi(SOURCE / "midi/violoncellopart.mid")
    if args.inspect:
        for label, midi in (("violin", violin), ("bass", bass)):
            print(label, "ppq", midi["ppq"])
            for track in midi["tracks"]:
                print("track", track["id"], "notes", len(track["notes"]), "meta", track["metadata"][:6])
                print(track["notes"][:12])
        return
    ppq = violin["ppq"]
    assert ppq == bass["ppq"] == 384
    violin_track = next(t for t in violin["tracks"] if t["notes"])
    bass_track = next(t for t in bass["tracks"] if t["notes"])
    assert [n["pitch"] for n in violin_track["notes"][:8]] == [78, 76, 74, 73, 71, 69, 71, 73]
    assert [n["pitch"] for n in bass_track["notes"][:8]] == ROOTS[:8]
    sections = []
    titles = ["主题初现", "流动的回廊", "层叠变奏", "旋律回应", "繁花展开"]
    for index in range(5):
        first_bar = 3 + index * 4
        start_tick = (first_bar - 1) * 4 * ppq
        stop_tick = start_tick + 16 * ppq
        selected = [n for n in violin_track["notes"] if start_tick <= n["tick"] < stop_tick]
        melody = []
        for note in selected:
            step = (note["tick"] - start_tick) * 4 / ppq
            source_duration = note["duration_ticks"] * 4 / ppq
            add_note(melody, step, source_duration * .9, note["pitch"], .69)
            melody[-1].update({"source_tick": note["tick"], "source_duration_ticks": note["duration_ticks"],
                               "source_duration": source_duration, "source_bar": first_bar + int(step // 16)})
        section = {"id": f"canon-{index + 1}", "name": titles[index], "bars": 4, "steps": 64,
                   "source_bars": [first_bar, first_bar + 3], "harmony": HARMONY,
                   "melody": melody, "patterns": {role: [accompaniment(role, pattern, melody) for pattern in range(4)]
                                                   for role in ["drums", "bass", "keys"]}}
        assert melody and all(section["patterns"][role][pattern] for role in section["patterns"] for pattern in range(4))
        sections.append(section)
    data = {"schema_version": 1, "song_id": "canon-in-d", "bpm": 84, "meter": [4, 4], "steps_per_beat": 4,
            "source": {"catalog_url": "https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=2047",
                       "title": "Canon per 3 Violini e Basso", "composer": "Johann Pachelbel",
                       "typesetter": "Michael Fischer v. Mollard", "license": "CC-BY-4.0",
                       "license_url": "https://creativecommons.org/licenses/by/4.0/",
                       "midi_sha256": sha256(SOURCE / "midi/violin_one_part.mid"),
                       "part": "violin I", "source_bars": [3, 22]},
            "adaptation": {"tempo_bpm": 84, "melody_gate": .9,
                           "description": "Continuous first-violin measures 3–22, split into five four-bar sections. Pitches and onsets preserved. Durations articulated to 90%; source durations retained. Original bass pitches guide new drums/bass/electric-piano accompaniment. This is a game excerpt, not the full composition or original orchestration."},
            "sections": sections}
    output = PROJECT / "content/scores/canon-in-d.json"
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    manifest = {"retrieved_utc": "2026-12-03", "selected_source": "Mutopia-2015/09/02-2047", "files": []}
    for path in sorted(SOURCE.rglob("*")):
        if path.is_file() and path.name != "manifest.json":
            manifest["files"].append({"path": path.relative_to(SOURCE).as_posix(), "bytes": path.stat().st_size, "sha256": sha256(path)})
    (SOURCE / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"output": str(output), "sections": len(sections), "melody_notes": [len(s["melody"]) for s in sections],
                      "source_bars": [3, 22], "duration_seconds": 5 * 16 * 60 / 84, "sha256": sha256(output)}, ensure_ascii=False))


if __name__ == "__main__":
    main()
