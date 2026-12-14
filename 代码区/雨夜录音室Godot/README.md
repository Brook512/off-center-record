# 雨夜录音室 · Godot 源码

本目录用于查看和复用旧版游戏的代码。工程配置和场景接线保留原样。主菜单、曲库、录制流程及导出脚本依赖已移除的贴图、字体、谱面和曲目数据，当前目录无法直接试玩完整游戏。

[海岸采样器 V6](../../文档区/美术工作台/海岸采样器/) 可独立使用。需要运行旧版时，请使用[含资源的历史版本及其启动说明](https://github.com/Brook512/off-center-record/tree/1a70ac2e8a62ceaa17169af8069faf1acd76c91c/代码区/雨夜录音室Godot)。

## 从哪里读起

| 模块 | 代码入口 |
| --- | --- |
| 编曲、乐句裁切与计分 | [ArrangementRun](core/arrangement_run.gd)、[PhraseResolver](core/phrase_resolver.gd)、[MusicScore](core/music_score.gd) |
| 音色合成与播放时钟 | [PCM 渲染](audio/pcm_renderer.gd)、[StudioAudio](audio/studio_audio.gd) |
| 录音台与曲目回放 | [Studio](ui/studio.gd)、[TrackView](ui/track_view.gd)、[App](services/app.gd) |
| 渲染与场景 | [着色器](shaders/)、[场景](scenes/)、[界面](ui/) |
| 自动检查与导入工具 | [测试](tests/)、[脚本](tools/) |

## 验证框架

使用 Godot 4.7.2，在本目录执行以下命令。框架测试可独立验证设置读写、音量总线、场景切换和历史记录。依赖曲库或图像的测试需要完整版本。

```sh
godot --headless --path . --import
godot --headless --path . --script res://framework/framework_smoke.gd -- --qa
```

成功时会输出 `FRAMEWORK_SMOKE_OK`。框架来源及修改记录见 [FRAMEWORK.md](FRAMEWORK.md)，第三方许可见 [GGT](third_party/ggt/LICENSE.txt) 和 [Godot](third_party/godot/LICENSE.txt)。
