"""Offline provenance/voice/meter tests. Does not start audio or touch saves."""
from __future__ import annotations

import hashlib
import json
import unittest
from pathlib import Path

from classic_score_pipeline import read_midi, midi_metadata, validate_score
from import_classics_a import CONFIGS, PROJECT


class ClassicScoreSourceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.scores = {c["id"]: json.loads((PROJECT / "content/scores" / (c["id"] + ".json")).read_text(encoding="utf8")) for c in CONFIGS}
        cls.sources = {c["id"]: read_midi(PROJECT / "third_party/music" / c["id"] / "source.mid") for c in CONFIGS}

    def test_retained_source_bytes_and_pd_edition(self):
        for c in CONFIGS:
            folder = PROJECT / "third_party/music" / c["id"]
            manifest = json.loads((folder / "source-manifest.json").read_text(encoding="utf8"))
            self.assertEqual(manifest["edition_license"], "Public Domain")
            for item in manifest["files"]:
                with self.subTest(song=c["id"], file=item["file"]):
                    data = (folder / item["file"]).read_bytes()
                    self.assertEqual(len(data), item["bytes"])
                    self.assertEqual(hashlib.sha256(data).hexdigest(), item["sha256"])
            self.assertIn("Public Domain", (folder / "source-page.html").read_text(encoding="utf8"))
            self.assertTrue((folder / "CREDITS.txt").is_file())

    def test_source_meter_tempo_and_runtime_contract(self):
        for c in CONFIGS:
            with self.subTest(song=c["id"]):
                score = self.scores[c["id"]]
                source = midi_metadata(self.sources[c["id"]])
                self.assertEqual(score["meter"], source["meters"][0]["meter"])
                self.assertEqual(score["bpm"], c["bpm"])
                self.assertEqual(score["source"]["source_midi_quarter_bpm"], source["tempos"][0]["quarter_bpm"])
                self.assertEqual(score["steps_per_beat"], 4)
                self.assertEqual(score["pulse_steps"], c["pulse_steps"])
                validate_score(score)
                first = score["sections"][0]["bar_map"][0]
                if c["pickup"]:
                    self.assertTrue(first["pickup"])
                    self.assertEqual(first["length_steps"], c["pickup"] * 4)
                else:
                    self.assertFalse(first["pickup"])
                self.assertEqual(len(score["sections"]), 5)

    def test_every_theme_note_matches_retained_raw_midi(self):
        for song_id, score in self.scores.items():
            midi = self.sources[song_id]
            for section in score["sections"]:
                for note in section["melody"]:
                    with self.subTest(song=song_id, segment=section["id"], tick=note["source_tick"], pitch=note["pitch"]):
                        candidates = [n for n in midi["tracks"][note["source_track"]]["notes"] if n["tick"] == note["source_tick"] and n["pitch"] == note["pitch"] and n["channel"] == note["source_channel"]]
                        self.assertEqual(len(candidates), 1)
                        self.assertEqual(candidates[0]["duration_ticks"], note["source_duration_ticks"])
                        self.assertAlmostEqual(note["source_duration"], candidates[0]["duration_ticks"] * 4 / midi["ppq"])
                        self.assertGreater(note["duration"], 0)
                        self.assertLessEqual(note["duration"], note["source_duration"] + 1e-7)

    def test_twelve_arrangements_have_distinct_events_and_source_pitches(self):
        for song_id, score in self.scores.items():
            for section in score["sections"]:
                for role in ("drums", "bass", "keys"):
                    signatures = {tuple((n["step"], n["duration"], n["pitch"], n["drum"]) for n in pattern) for pattern in section["patterns"][role]}
                    with self.subTest(song=song_id, segment=section["id"], role=role):
                        self.assertEqual(len(signatures), 4, "Velocity-only variants do not count as distinct cards")
                    if role == "drums": continue
                    for pattern in section["patterns"][role]:
                        for note in pattern:
                            windows = [h for h in section["harmony_source"] if h["step"] <= note["step"] < h["step"] + h["duration"]]
                            self.assertEqual(len(windows), 1)
                            self.assertIn(note["pitch"] % 12, {p % 12 for p in windows[0]["pitches"]})

    def test_section_maps_are_contiguous_in_performed_time(self):
        for song_id, score in self.scores.items():
            cursor = 0
            for section in score["sections"]:
                self.assertEqual(section["performance_start_tick"], cursor)
                cursor = section["performance_end_tick"]
                local = 0
                for bar in section["bar_map"]:
                    self.assertEqual(bar["start_step"], local)
                    local += bar["length_steps"]
                    if not bar["pickup"]:
                        self.assertEqual(bar["length_steps"], score["meter"][0] * 16 / score["meter"][1])
                self.assertEqual(local, section["steps"])
            signatures = [tuple((n["step"], n["pitch"], n["duration"]) for n in s["melody"]) for s in score["sections"]]
            self.assertEqual(len(set(signatures)), 5, song_id)

    def test_fur_elise_skip_first_ending_and_preserve_pickup(self):
        score = self.scores["fur-elise"]
        all_notes = [n for s in score["sections"] for n in s["melody"]]
        self.assertEqual([n["pitch"] for n in all_notes[:9]], [76,75,76,75,76,71,74,72,69])
        self.assertFalse(any(4224 <= n["source_tick"] < 4608 for n in all_notes))
        self.assertTrue(any(n["source_tick"] == 4608 and n["performance_tick"] == 4224 for n in all_notes))
        self.assertEqual(score["sections"][1]["source_ranges"], [{"start_tick":2496,"end_tick":4224},{"start_tick":4608,"end_tick":5184}])
        expected = [n for n in self.sources["fur-elise"]["tracks"][1]["notes"] if n["tick"] < 12096 and not 4224 <= n["tick"] < 4608]
        self.assertEqual([(n["source_tick"], n["pitch"]) for n in all_notes], [(n["tick"], n["pitch"]) for n in expected])

    def test_clair_cross_staff_is_theme_not_full_piano(self):
        score = self.scores["clair-de-lune"]
        lower = [n for s in score["sections"] for n in s["melody"] if n["source_track"] == 2]
        self.assertEqual([(n["source_tick"],n["pitch"]) for n in lower], [(192,65),(192,68)])
        self.assertTrue(all(n["source_duration_ticks"] == 1536 and n["adapted_duration_ticks"] == 192 and n["duration"] == 2 for n in lower))
        self.assertTrue(any(n["tie_from_previous"] for s in score["sections"] for n in s["melody"]), "Long source ties must survive section boundaries")
        self.assertEqual([n["pitch"] for n in score["sections"][0]["melody"][:6]], [65,68,77,80,73,77])

    def test_entertainer_intro_hands_and_syncopation(self):
        score = self.scores["the-entertainer"]
        intro = score["sections"][0]["melody"]
        self.assertEqual([n["pitch"] for n in intro if n["source_tick"] < 768], [86,88,84,81,83,79])
        lower = [n for n in intro if n["source_track"] == 2]
        self.assertEqual([(n["source_tick"], n["pitch"]) for n in lower], [(1824,57),(2016,59),(2112,57),(2208,56),(2304,55)])
        self.assertTrue(any(n["duration"] >= 3 and n["step"] % 4 != 0 for s in score["sections"][1:] for n in s["melody"]))

    def test_turkish_graces_are_real_fractional_source_events(self):
        score = self.scores["turkish-march"]
        tiny = [n for s in score["sections"] for n in s["melody"] if n["source_duration_ticks"] <= 10]
        self.assertTrue(tiny)
        self.assertTrue(any(n["step"] % 1 for n in tiny))
        self.assertTrue(all(abs(n["duration"] - n["source_duration_ticks"] / 96) < 1e-8 for n in tiny))
        self.assertEqual(score["source"]["source_midi_quarter_bpm"], 60)
        self.assertEqual(score["bpm"], 120)


if __name__ == "__main__":
    unittest.main(verbosity=2)
