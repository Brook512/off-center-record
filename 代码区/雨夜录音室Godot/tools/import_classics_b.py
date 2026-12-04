"""Reproducible offline score imports, group B. No third-party performances.

Source evidence and licensing travel with each score. Steps = quarter / 4.
Run with py -3.11 tools/import_classics_b.py [song-id ...].
"""
from __future__ import annotations

import argparse
import json
import shutil
import struct
from pathlib import Path
from fractions import Fraction
import xml.etree.ElementTree as ET

from classic_score_pipeline import (read_midi, midi_metadata, make_bars,
    extract_section, source_harmony, build_patterns, write_bundle, sha256)

PROJECT = Path(__file__).resolve().parents[1]
SOURCES = PROJECT / "third_party/music"

CONFIG = {
    "sugar-plum": dict(name="糖梅仙子之舞", composer="Pyotr Ilyich Tchaikovsky", key="E minor",
        original_title="Danse de la Fée-Dragée, Op.71a, II(b)", copyright_notice="Historical composition/edition; scan credited to Sibley Music Library",
        bpm=80, meter=[2, 4], pulse=4, count=20, group=4, pickup=0, style="lyrical",
        midi="source-transcription.json", melody=[1], harmony=[1], license="CC-BY-4.0",
        source_license="Public-domain historical composition/edition; Sibley NoC-US-1.0 statement is US-specific",
        source_license_url="https://rightsstatements.org/page/NoC-US/1.0/",
        license_url="https://creativecommons.org/licenses/by/4.0/",
        author="Historical score: P. I. Tchaikovsky / D. Rahter; new manual transcription: Rainy Night Records / Codex",
        catalog="https://sibleydigitalscores.lib.rochester.edu/s/sibley-digital-scores/item/430472",
        edition="D. Rahter early full-score reprint, plate 319, printed pages 48–51; Sibley Music Library scan, hdl:1802/18390",
        part="Complete notated right-hand celesta staff, source bars 5–24; all chord tones and rests retained. Concert rendering uses written piano-option pitches, without the celesta octave transposition. Accompaniment pitch pools are taken from those actual right-hand sonorities, not a claimed transcription of the orchestral bass.",
        names=["糖晶闪烁", "轻盈足尖", "魔法回声", "暗香流转", "舞步留白"]),
    "nocturne-op9-2": dict(name="降E大调夜曲", composer="Frédéric Chopin", key="E-flat major",
        original_title="Nocturne, Op.9 No.2", copyright_notice="Typeset using LilyPond by Renato Biolcati Rinaldi. Copyright © 2014. Mutopia-2014/12/18-1590",
        bpm=66, meter=[12, 8], pulse=6, count=10, group=2, pickup=.5, style="lyrical",
        midi="source.mid", melody=[1], harmony=[2], license="CC-BY-SA-3.0",
        license_url="https://creativecommons.org/licenses/by-sa/3.0/",
        author="Renato Biolcati Rinaldi", catalog="https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=1590",
        edition="Mutopia-2014/12/18-1590; G. Schirmer, New York, 1881",
        part="Complete upper piano staff, including source ornaments and polyphony; no top-note reduction",
        names=["夜色初临", "轻声问候", "回望灯影", "心绪流转", "夜曲余温"]),
    "spring": dict(name="春", composer="Antonio Vivaldi", key="E major",
        original_title="La Primavera / Spring, Op.8 No.1", copyright_notice="Typeset using LilyPond by Anonymous. Copyright © 2010. Mutopia-2010/02/08-301",
        bpm=115, meter=[4, 4], pulse=4, count=20, group=4, pickup=0, style="baroque",
        midi="source-mids/spring-score.mid", melody=[1], harmony=[3, 4, 5], license="CC-BY-SA-3.0",
        license_url="https://creativecommons.org/licenses/by-sa/3.0/",
        author="Anonymous (Mutopia Project)", catalog="https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=301",
        edition="Mutopia-2010/02/08-301; source Performers' Facsimiles",
        part="First movement, complete solo violin MIDI track 1; other strings provide source harmony",
        names=["春意初醒", "枝头回声", "暖风轻拂", "繁花渐盛", "春日回旋"]),
    "blue-danube": dict(name="蓝色多瑙河", composer="Johann Strauss II", key="C major (source arrangement)",
        original_title="The Blue Danube Waltz (main theme), Op.314", copyright_notice="Copyright (c) The Mutopia Project and Nikos Kouremenos, 2005-2014. Mutopia-2014/03/24-519",
        bpm=150, meter=[3, 4], pulse=4, count=20, group=4, pickup=1, style="waltz",
        midi="source.mid", melody=[1], harmony=[2], license="CC-BY-SA-4.0",
        license_url="https://creativecommons.org/licenses/by-sa/4.0/",
        author="Nikos Kouremenos", catalog="https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=519",
        edition="Mutopia-2014/03/24-519; simplified C-major main theme, based on Christian Mondrup's four-hand reduction (WIMA)",
        part="Complete upper piano staff of the C-major simplified main-theme arrangement, including chord pairs",
        names=["水面微光", "圆舞初起", "波纹相随", "河岸灯火", "流水回旋"]),
    "the-swan": dict(name="天鹅", composer="Camille Saint-Saëns", key="G major",
        original_title="Le Cygne (The Swan), Le Carnaval des Animaux", copyright_notice="Arrangement by Paul De Bra, 2018. Creative Commons Attribution",
        bpm=70, meter=[6, 4], pulse=4, count=10, group=2, pickup=0, style="lyrical",
        midi="source.mscx", melody=[1], harmony=[2, 3, 5], license="CC-BY-4.0",
        license_url="https://creativecommons.org/licenses/by/4.0/",
        author="Paul De Bra", catalog="https://www.de-bra.nl/arrangements.html#lecygne",
        edition="Paul De Bra, 2018, accordion quintet; source notation license confirmed by author page/PDF and IMSLP 520162/552431",
        part="Complete Acc. 1 concert-pitch voice; source measures 2–11, omitting only the introductory silent melody bar",
        names=["浮光初现", "轻漾湖心", "羽影流转", "水天相接", "静水回声"]),
}


def parse_swan(path: Path) -> dict:
    """Parse the documented first eleven measures of MuseScore 2.06.

    Only source staves actually consumed by this import are parsed. Notes store
    concert pitch in MSCX; instrument display transposition is NOT added again.
    Ties merge into one event. Unsupported timing constructs fail explicitly.
    """
    score = ET.parse(path).getroot().find("Score")
    ppq = int(score.findtext("Division"))
    midi = {"format": 1, "ppq": ppq, "tracks": [{"id": 0, "notes": [], "metadata": [], "end_tick": 11 * 6 * ppq}]}
    durations = {"whole": 4, "half": 2, "quarter": 1, "eighth": .5, "16th": .25, "32nd": .125}
    for staff in score.findall("Staff"):
        sid = int(staff.get("id"))
        notes, ties = [], {}
        track = {"id": sid, "notes": notes, "metadata": [], "end_tick": 11 * 6 * ppq}
        midi["tracks"].append(track)
        if sid == 4:  # Not used; has an ottava display and additional voicings.
            continue
        velocity = 70
        for measure in staff.findall("Measure")[:11]:
            number = int(measure.get("number"))
            cursor = (number - 1) * 6 * ppq
            assert measure.get("len") is None
            assert not any(measure.findall(t) for t in ("Tuplet", "tick", "voice"))
            for element in measure:
                if element.tag == "Dynamic":
                    velocity = int(element.findtext("velocity", str(velocity)))
                if element.tag not in ("Chord", "Rest"):
                    continue
                dtype = element.findtext("durationType")
                length = 6 if dtype == "measure" else durations[dtype]
                dots = int(element.findtext("dots", "0"))
                length *= sum(2 ** -k for k in range(dots + 1))
                ticks = round(length * ppq)
                if element.tag == "Chord":
                    for note in element.findall("Note"):
                        pitch = int(note.findtext("pitch"))
                        continuation = note.find("endSpanner")
                        tied = ties.pop(continuation.get("id"), None) if continuation is not None else None
                        if tied is not None:
                            assert tied["pitch"] == pitch and tied["tick"] + tied["duration_ticks"] == cursor
                            tied["duration_ticks"] += ticks
                            event = tied
                        else:
                            event = {"tick": cursor, "duration_ticks": ticks, "pitch": pitch,
                                     "velocity": velocity, "channel": sid - 1,
                                     "source_measure": number, "source_note_lid": note.findtext("lid")}
                            notes.append(event)
                        tie = note.find("Tie")
                        if tie is not None:
                            ties[tie.get("id")] = event
                cursor += ticks
            assert cursor == number * 6 * ppq, (sid, number, cursor)
        assert not ties, "Excerpt ends within unresolved tie; extend parser range"
    return midi


def parse_sugar(path: Path) -> dict:
    data = json.loads(path.read_text(encoding="utf8"))
    ppq = 960
    notes = []
    for bar in data["bars"]:
        for event in bar["right_hand_events"]:
            for pitch in event["pitches"]:
                notes.append({"tick": round(((bar["source_bar"]-1)*8+event["step"])*ppq/4),
                    "duration_ticks": round(event["duration"]*ppq/4), "pitch": pitch,
                    "velocity": 76, "channel": 0, "source_page": bar["printed_page"],
                    "source_measure": bar["source_bar"]})
    return {"format": 1, "ppq": ppq, "tracks": [
        {"id": 0, "notes": [], "metadata": [], "end_tick": 24*2*ppq},
        {"id": 1, "notes": notes, "metadata": [], "end_tick": 24*2*ppq}]}


def vlq(n: int) -> bytes:
    out = [n & 127]
    while n > 127:
        n >>= 7
        out.insert(0, (n & 127) | 128)
    return bytes(out)


def export_midi(score: dict, path: Path) -> None:
    """Editable demonstration MIDI, melody + pattern 0 of each role.

    Full twelve-pattern choices are in the adjacent JSON; this MIDI is an
    explicitly identified example realization, never a third-party recording.
    """
    ppq = 960
    tracks = []
    tempo = round(60_000_000 / score["bpm"])
    meter = score["meter"]
    meta = b"\0\xff\x51\x03" + tempo.to_bytes(3, "big")
    meta += b"\0\xff\x58\x04" + bytes([meter[0], (meter[1]).bit_length()-1, 24, 8])
    text = (score["song_id"] + " | " + score["adaptation"]["data_license"] + " | see ATTRIBUTION.txt").encode("utf8")
    meta += b"\0\xff\x01" + vlq(len(text)) + text + b"\0\xff\x2f\0"
    tracks.append(meta)
    for role, channel in [("melody", 0), ("drums", 9), ("bass", 1), ("keys", 2)]:
        events, offset = [], 0
        for section in score["sections"]:
            ns = section["melody"] if role == "melody" else section["patterns"][role][0]
            for n in ns:
                start = round((offset + n["step"]) * ppq / 4)
                end = round((offset + n["step"] + n["duration"]) * ppq / 4)
                events.extend([(start, 1, bytes([0x90 | channel, n["pitch"], max(1, round(n["velocity"] * 127))])),
                               (end, 0, bytes([0x80 | channel, n["pitch"], 0]))])
            offset += section["steps"]
        events.sort(key=lambda e: (e[0], e[1], e[2]))
        data = b"\0\xff\x03" + vlq(len(role)) + role.encode()
        last = 0
        for tick, _, event in events:
            data += vlq(tick - last) + event
            last = tick
        data += b"\0\xff\x2f\0"
        tracks.append(data)
    path.write_bytes(b"MThd" + struct.pack(">IHHH", 6, 1, len(tracks), ppq) +
                     b"".join(b"MTrk" + struct.pack(">I", len(t)) + t for t in tracks))


def import_song(song_id: str) -> dict:
    c = CONFIG[song_id]
    folder = SOURCES / song_id
    path = folder / c["midi"]
    midi = parse_swan(path) if song_id == "the-swan" else parse_sugar(path) if song_id == "sugar-plum" else read_midi(path)
    metadata = midi_metadata(midi)
    start = 6 * midi["ppq"] if song_id == "the-swan" else 8 * midi["ppq"] if song_id == "sugar-plum" else 0
    bars = make_bars(midi["ppq"], c["meter"], c["count"], c["pickup"],
                     start_tick=start, first_bar=2 if song_id == "the-swan" else 5 if song_id == "sugar-plum" else 1)
    score = {"schema_version": 1, "song_id": song_id, "bpm": c["bpm"],
        "meter": c["meter"], "steps_per_beat": 4, "pulse_steps": c["pulse"],
        "source": {"catalog_url": c["catalog"], "title": c["original_title"], "composer": c["composer"],
            "copyright_notice": c["copyright_notice"],
            "typesetter": c["author"], "edition": c["edition"], "license": c.get("source_license", c["license"]),
            "license_url": c.get("source_license_url", c["license_url"]), "source_file": c["midi"], "source_sha256": sha256(path),
            "part": c["part"], "selected_tracks": c["melody"], "harmony_tracks": c["harmony"],
            "source_bars": [bars[0]["source_bar"], bars[-1]["source_bar"]]},
        "adaptation": {"tempo_bpm": c["bpm"], "bpm_unit": "quarter_note", "melody_gate": 1,
            "description": "Five contiguous source-score excerpts; full selected voice retained. Twelve newly arranged patterns follow source accompaniment pitch pools and real meter; no recorded performance used.",
            "adapter": "Rainy Night Records project / Codex-assisted score pipeline", "data_license": c["license"],
            "changes": ["Theme excerpt split into five contiguous sections", "Source voice reassigned to synthesized game instrument", "Three instruments with four selectable accompaniment textures each", "Uniform notated durations; expressive rubato and dynamic variation are not simulated"]},
        "sections": []}
    if song_id == "the-swan":
        score["adaptation"]["changes"].append("70 quarter BPM chosen within source's 65–75 marking; introductory silent melody measure 1 omitted")
    if song_id == "sugar-plum":
        score["source"]["source_type"] = "manual_notation_transcription; source_tick is computed from printed bar and notated onset, not a downloaded MIDI tick"
        score["source"]["source_scan_sha256"] = sha256(folder / "source-original-score.pdf")
        score["source"]["scan_url"] = "https://sibleydigitalscores.lib.rochester.edu/files/original/430472/39087009433006score.pdf"
        score["adaptation"]["changes"].extend([
            "80 quarter BPM chosen for the source Andante non troppo marking, which has no numeric metronome indication",
            "Written pitches retained as the printed piano substitute; no additional celesta octave shift",
            "Right-hand rests in bars 23–24 remain rests; accompaniment uses only source right-hand pitch pools and stays silent there except designed drum patterns",
            "Manual transcription and new arrangement data CC BY 4.0; this does not relabel the historical composition or scan as CC BY"])
    for i in range(5):
        left = i*c["group"] + (1 if c["pickup"] and i > 0 else 0)
        right = (i+1)*c["group"] + (1 if c["pickup"] else 0)
        chunk = bars[left:right]
        section = extract_section(midi, c["melody"], chunk[0]["source_start_tick"], chunk[-1]["source_end_tick"], chunk)
        section.update(id=f"{song_id}-{i+1}", name=c["names"][i])
        harmony = source_harmony(midi, c["harmony"], section, c["pulse"], c["melody"])
        if song_id == "sugar-plum":
            for window in harmony:
                window["source_rule"] = window["source_rule"].replace("lower_staff", "selected_celesta_right_hand")
        section["source_harmony"] = harmony
        section["harmony"] = ["source:" + ",".join(map(str, sorted({p % 12 for p in h["pitches"]}))) for h in harmony]
        section["patterns"] = build_patterns(section, harmony, c["style"], c["pulse"])
        score["sections"].append(section)
    report = write_bundle(score, metadata, folder)
    target = PROJECT / "content/scores" / (song_id + ".json")
    shutil.copyfile(target, folder / "adapted-score.json")
    export_midi(score, folder / "adapted-example.mid")
    license_scope = ("New manual transcription and derived music-data files only. The historical composition/edition and library scan retain their original rights status; CC BY is not asserted over the scan."
        if song_id == "sugar-plum" else "Source arrangement/engraving and these derived music-data files, not all game program code or unrelated artwork.")
    attribution = f'''{c['name']} — {c['composer']}
Original title: {c['original_title']}
Source edition: {c['edition']}
Engraving / arrangement credit: {c['author']}
Supplied notice: {c['copyright_notice']}
Source: {c['catalog']}
Source data: {c['midi']} (SHA256 {sha256(path)})
Source license/status: {c.get('source_license', c['license'])}
Adapted music data license: {c['license']} — {c['license_url']}

Changes by Rainy Night Records / Codex-assisted score pipeline, 2026-12-04:
{chr(10).join('- '+change for change in score['adaptation']['changes'])}
Voice: {c['part']}
Excerpt: source bars {score['source']['source_bars']}; {c['bpm']} quarter-note BPM; meter {c['meter'][0]}/{c['meter'][1]}.

adapted-score.json and adapted-example.mid are offered under {c['license']}.
The runtime content/scores/{song_id}.json is byte-identical to adapted-score.json.
adapted-example.mid demonstrates melody + first pattern per instrument; all twelve
patterns remain editable in adapted-score.json. No third-party performance recording
is included. Attribution does not imply the source creator endorses this game.

License scope: {license_scope} Keep this directory and its
editable JSON/MIDI available beside the distributed game, without additional legal
or technical restrictions on these licensed music-data files. Preserve supplied
notices and the full license text. ShareAlike data retain the corresponding license.
Final release-territory rights review is still required; no worldwide clearance
warranty is inferred from a catalog's public-domain or Creative Commons label.
'''
    (folder / "ATTRIBUTION.txt").write_text(attribution, encoding="utf8")
    (folder / "CREDITS.txt").write_text(attribution, encoding="utf8")
    manifest = {"song_id": song_id, "source_license": c.get("source_license", c["license"]), "adapted_data_license": c["license"],
        "license_url": c["license_url"], "attribution": c["author"], "source_url": c["catalog"],
        "runtime_score": str(target.relative_to(PROJECT)).replace("\\", "/"),
        "license_scope": license_scope,
        "distribution": "Ship this editable source-and-adaptation bundle outside the PCK without additional restrictions",
        "recorded_performance_used": False, "final_territory_review": "required_before_release",
        "files": {str(p.relative_to(folder)).replace("\\", "/"): sha256(p) for p in folder.rglob("*")
                  if p.is_file() and p.name not in ("rights-manifest.json",) and ".blocked" not in p.name and p.suffix not in (".png", ".import", ".uid")}}
    (folder / "rights-manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2)+"\n", encoding="utf8")
    entry = {"id": song_id, "name": c["name"], "status": "playable_prototype", "bpm": c["bpm"],
        "key": c["key"], "target": 900, "meter": c["meter"], "steps_per_beat": 4, "pulse_steps": c["pulse"],
        "score_provider": "MusicScore", "score_file": f"res://content/scores/{song_id}.json",
        "description": c["part"], "attribution": f"{c['composer']} · {c['author']} · {c['license']}",
        "license_url": c["license_url"], "credits_path": f"res://third_party/music/{song_id}/ATTRIBUTION.txt",
        "sections": [{k: s[k] for k in ("id", "name", "bars", "steps", "source_bars", "bar_map")} for s in score["sections"]]}
    return {"catalog": entry, "verification": report}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("songs", nargs="*", help="Song ids; omit to rebuild all five B scores")
    args = parser.parse_args()
    unknown = [song for song in args.songs if song not in CONFIG]
    if unknown:
        parser.error("Unknown song ids: " + ", ".join(unknown))
    results = [import_song(song) for song in (args.songs or CONFIG)]
    # Partial runs update entries without discarding other completed B imports.
    catalog_path = PROJECT / "content/classic_catalog_b.json"
    previous = json.loads(catalog_path.read_text(encoding="utf8")) if catalog_path.exists() else {"songs": []}
    entries = {e["id"]: e for e in previous["songs"]}
    entries.update({r["catalog"]["id"]: r["catalog"] for r in results})
    catalog_path.write_text(json.dumps({"version": 1, "songs": list(entries.values())}, ensure_ascii=False, indent=2)+"\n", encoding="utf8")
    print(json.dumps([r["verification"] for r in results], ensure_ascii=True, indent=2))


if __name__ == "__main__":
    main()
