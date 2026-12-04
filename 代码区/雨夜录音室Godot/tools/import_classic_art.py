"""Register existing generated PNGs and atlas regions, without editing pixels."""
import hashlib
import json
from pathlib import Path
import shutil

project = Path(__file__).resolve().parents[1]
web = project.parent / "雨夜像素录音室/dist"
source = web / "assets/classic-albums-v1"
module = (web / "classic-albums.js").read_text(encoding="utf-8-sig")
albums, _ = json.JSONDecoder().raw_decode(module.split("export const CLASSIC_ALBUMS = ", 1)[1])
manifest = json.loads((source / "asset-manifest.json").read_text(encoding="utf-8-sig"))
records = {entry["path"]: entry for entry in manifest["assets"]}
skin_path = project / "content/paper_skin.json"
skin = json.loads(skin_path.read_text(encoding="utf-8-sig"))
textures = skin["textures"]
themes = {"rain-night-walk": {"scene": "scene-room", "front": "card-front", "back": "card-back", "cover": "album-cover-rain-night-walk", "rain": .32}}
textures["album-cover-rain-night-walk"] = dict(textures["card-back"])
copied = []
for album in albums:
    song = album["id"]
    theme = {"accent": album["accent"], "emotion": album["emotion"], "rain": 0.0,
             "source_background_status": "draft-below-native-1080p"}
    if song == "canon-in-d":
        # Preserve the already reviewed native Canon scene rather than replacing
        # it with a different web draft. Cover and card aliases are unchanged.
        textures["album-cover-" + song] = dict(textures["canon-cover"])
        theme.update(scene="canon-scene-draft", front="canon-front", back="canon-back", cover="album-cover-" + song)
    else:
        folder = project / "assets/albums" / song
        folder.mkdir(parents=True, exist_ok=True)
        for role, file in [("cover", "cover.png"), ("scene", "scene-draft.png"), ("cards", "cards.png")]:
            relative = song + "/" + file
            entry = records[relative]
            original = source / relative
            assert hashlib.sha256(original.read_bytes()).hexdigest() == entry["sha256"], relative
            output = folder / file
            shutil.copyfile(original, output)
            key = "album-" + role + "-" + song
            textures[key] = {"path": "res://assets/albums/" + relative,
                             "region": [0, 0, entry["width"], entry["height"]],
                             "source_size": [entry["width"], entry["height"]], "sha256": entry["sha256"]}
            copied.append({"song": song, "path": str(output.relative_to(project)), "sha256": entry["sha256"], "operation": "byte-for-byte copy"})
            if role != "cards":
                theme[role] = key
        for side in ["front", "back"]:
            key = "album-" + side + "-" + song
            textures[key] = {"path": "res://assets/albums/" + song + "/cards.png",
                             "region": album["cardFrames"][side]["bounds"]}
            theme[side] = key
    themes[song] = theme
skin["themes"] = themes
skin["theme_assets_revision"] = "classic-albums-v1-native"
skin_path.write_text(json.dumps(skin, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
notice = project / "assets/albums/ASSET-NOTICE.txt"
notice.write_text("十首经典主题资产\n新增九套沿用项目图像生成原件，逐字节复制；卡农保留0.3已验收素材。\n卡牌以图集区域读取，没有裁切或重画原件。源场景仍为1672×941构图稿，不宣称达到原生1080制作标准。\n原提示与生成记录位于资源区/美术/经典唱片十套-v1。图像主题不构成音乐可玩性证据。\n", encoding="utf-8")
(project / "verification/classic-art-import.json").write_text(json.dumps({"copied": copied, "themes": list(themes), "source_pixels_unchanged": True}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"CLASSIC_ART_IMPORT_OK: {len(themes)} themes, {len(copied)} PNG copies")
