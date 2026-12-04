"""Build local OFL web fonts from pinned upstream originals.

Requires fonttools[woff]==4.69.1. No network is used unless --fetch is given.
Original TTF files and licenses stay under art-source/fonts; only renamed,
subsetted WOFF2 files, notices, and coverage data are emitted into dist.
"""
from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import shutil
import unicodedata
import urllib.request
import brotli

from fontTools import __version__ as fonttools_version
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
SOURCES = ROOT / "art-source" / "fonts"
OUTPUT = ROOT / "dist" / "assets" / "fonts"
CONFIG = SOURCES / "sources.json"


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def fetch_file(url: str, path: Path) -> None:
    request = urllib.request.Request(url, headers={"User-Agent": "RainyNight-font-build/1.0"})
    with urllib.request.urlopen(request, timeout=90) as response:
        data = response.read()
    if not data:
        raise ValueError(f"Empty download: {url}")
    path.write_bytes(data)
    print(f"Fetched {path.name}: {len(data):,} bytes", flush=True)


def character_sets() -> tuple[set[int], set[int], set[int]]:
    # GB2312 rows 16–87 contain all 6763 standardized Chinese characters.
    han = set()
    for lead in range(0xB0, 0xF8):
        for trail in range(0xA1, 0xFF):
            try:
                han.update(map(ord, bytes([lead, trail]).decode("gb2312")))
            except UnicodeDecodeError:
                pass
    if len(han) != 6763:
        raise ValueError(f"Unexpected GB2312 Han count: {len(han)}")
    current = set()
    for path in sorted((ROOT / "dist").rglob("*")):
        if path.suffix.lower() in {".js", ".html", ".css"}:
            current.update(ord(c) for c in path.read_text(encoding="utf-8") if not unicodedata.category(c).startswith("C"))
    common = set(range(0x20, 0x100)) | set(range(0x2000, 0x2070)) | set(range(0x3000, 0x3040)) | set(range(0xFF01, 0xFF65))
    return han, current, common


def codepoints(values: set[int]) -> list[dict]:
    return [{"codepoint": f"U+{c:04X}", "character": chr(c)} for c in sorted(values)]


def rename_font(font: TTFont, family: str, weight: int | list[int]) -> None:
    # A new family identity avoids upstream Reserved Font Names on derivatives.
    style = "Regular" if isinstance(weight, list) else "Medium" if weight == 500 else "SemiBold"
    ps_name = family.replace(" ", "") + "-" + style
    names = {1: family, 2: style, 3: ps_name + ";RainyNightWebSubset", 4: family + " " + style, 6: ps_name, 16: family, 17: style, 21: family, 22: style}
    for name_id, value in names.items():
        font["name"].removeNames(nameID=name_id)
        font["name"].setName(value, name_id, 3, 1, 0x409)
    # Full upstream copyrights and OFL metadata (name IDs 0, 13 and 14) survive.
    font["name"].setName("Web-only renamed subset for Rainy Night Records. See bundled OFL and FONT-NOTICE.txt.", 10, 3, 1, 0x409)
    if "fvar" in font:
        for instance in font["fvar"].instances:
            if getattr(instance, "postscriptNameID", 0xFFFF) != 0xFFFF:
                instance.postscriptNameID = 0xFFFF


def build_font(spec: dict, han: set[int], current: set[int], common: set[int]) -> dict:
    source = SOURCES / spec["sourceFile"]
    digest = sha256(source)
    if spec.get("expectedSha256") and digest != spec["expectedSha256"]:
        raise ValueError(f"Source checksum mismatch: {source.name}")
    font = TTFont(source, recalcTimestamp=False)
    original_cmap = set(font.getBestCmap())
    requested = (common | current | han) if spec["id"] != "meter" else (common | {c for c in current if c < 0x3000})
    options = subset.Options()
    options.flavor = "woff2"
    options.recalc_timestamp = False
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    options.name_legacy = True
    options.name_languages = ["*"]
    options.notdef_glyph = True
    options.notdef_outline = True
    options.recommended_glyphs = True
    sub = subset.Subsetter(options=options)
    sub.populate(unicodes=requested & original_cmap)
    sub.subset(font)
    # Subset before instancing: fontTools may remove empty gvar entries during
    # instancing, which its subsequent glyph subsetter otherwise expects.
    if isinstance(spec["weight"], list):
        font = instantiateVariableFont(font, {"wght": tuple(spec["weight"])}, inplace=True)
    rename_font(font, spec["webFamily"], spec["weight"])
    font.flavor = "woff2"
    destination = OUTPUT / spec["outputFile"]
    font.save(destination, reorderTables=True)
    font.close()
    verified = TTFont(destination, recalcTimestamp=False)
    cmap = set(verified.getBestCmap())
    chinese_missing = {c for c in current if 0x3400 <= c <= 0x9FFF and c not in cmap}
    if spec["id"] != "meter" and (han - cmap or chinese_missing):
        raise ValueError(f"Chinese glyph coverage failure for {destination.name}: {codepoints((han - cmap) | chinese_missing)}")
    result = {
        **spec,
        "sourceSha256": digest,
        "sourceBytes": source.stat().st_size,
        "webSha256": sha256(destination),
        "webBytes": destination.stat().st_size,
        "glyphCodepointCount": len(cmap),
        "gb2312HanCovered": len(han & cmap),
        "currentChineseMissing": codepoints(chinese_missing) if spec["id"] != "meter" else "not-applicable-latin-numeral-font",
        "currentUnsupportedCharacters": codepoints(current - original_cmap),
        "webFontCoverageMissingFromOriginal": codepoints((requested & original_cmap) - cmap),
        "license": "SIL Open Font License 1.1",
        "licenseSha256": sha256(SOURCES / spec["licenseFile"]),
        "axes": {a.axisTag: [a.minValue, a.maxValue] for a in verified["fvar"].axes} if "fvar" in verified else {},
    }
    verified.close()
    shutil.copyfile(SOURCES / spec["licenseFile"], OUTPUT / spec["licenseFile"])
    print(f"Built {destination.name}: {result['webBytes']:,} bytes; GB2312 {result['gb2312HanCovered']}/6763", flush=True)
    return result


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fetch", action="store_true", help="Download pinned upstream originals and licenses before generating.")
    args = parser.parse_args()
    specs = json.loads(CONFIG.read_text(encoding="utf-8"))["fonts"]
    OUTPUT.mkdir(parents=True, exist_ok=True)
    if args.fetch:
        jobs = [(spec["sourceUrl"], SOURCES / spec["sourceFile"]) for spec in specs]
        jobs += [(spec["licenseUrl"], SOURCES / spec["licenseFile"]) for spec in specs]
        with ThreadPoolExecutor(max_workers=6) as pool:
            list(pool.map(lambda job: fetch_file(*job), jobs))
    han, current, common = character_sets()
    results = [build_font(spec, han, current, common) for spec in specs]
    manifest = {"schemaVersion": 1, "fontToolsVersion": fonttools_version, "brotliVersion": brotli.__version__, "coveragePolicy": "All 6763 GB2312 Han characters + ASCII/Latin-1/common punctuation + current dist HTML/CSS/JS characters where supported; meter font is Latin/numerals only. Missing symbols retain browser fallback.", "currentDistCodepointCount": len(current), "fonts": results, "totalWebFontBytes": sum(r["webBytes"] for r in results)}
    (OUTPUT / "font-manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    shutil.copyfile(SOURCES / "FONT-NOTICE.txt", OUTPUT / "FONT-NOTICE.txt")
    print(f"Total WOFF2 payload: {manifest['totalWebFontBytes']:,} bytes", flush=True)


if __name__ == "__main__":
    main()
