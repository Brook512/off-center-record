# Godot 开源框架选型与集成

本工程采用 **Crystal Bit Godot Game Template（GGT）的核心运行模块 + 项目独立玩法层**。使用 GDScript，已核对本机引擎为 `4.7.2.stable.mono.official.ed1daf0bf`；不依赖 C# 或 .NET 运行库。原生设计分辨率为 1920×1080。

## 选型

| 候选 | 官方能力与许可 | 对本项目的判断 |
| --- | --- | --- |
| [Crystal Bit GGT](https://github.com/crystal-bit/godot-game-template) | MIT；Godot 4.7；游戏类型无关；场景加载、历史记录、配置管理 | **采用。** 基础服务容易拆分，保留雨夜录音室自己的模块化界面和音乐玩法，依赖面小。 |
| [Maaack Game Template](https://github.com/Maaack/Godot-Game-Template) | MIT；官方说明 Godot 4.7、兼容 4.4+；完整菜单、暂停、辅助功能、存档与场景加载插件 | 功能覆盖广，但本项目已有明确视觉方案，引入整套菜单和编辑器插件需要更多替换工作。 |
| [Maaack Minimal Game Template](https://github.com/Maaack/Godot-Minimal-Game-Template) | MIT；Godot 4.7、兼容 4.4+；基础菜单和关卡管理，场景加载/音乐控制器另行提供 | 适合快速菜单起步；本项目更需要独立基础服务，因此选择 GGT 的核心组件。 |

以上适配判断是本工程的技术选择；官方能力以链接中的 README 为依据。

## 固定来源

- 仓库：<https://github.com/crystal-bit/godot-game-template>
- 发布标签：[`2026.06.0`](https://github.com/crystal-bit/godot-game-template/releases/tag/2026.06.0)
- 固定提交：[`ee57355589923b63376019e3ae341e19f3569884`](https://github.com/crystal-bit/godot-game-template/commit/ee57355589923b63376019e3ae341e19f3569884)
- 上游目录：`addons/ggt-core/`
- 本地目录：`third_party/ggt/core/`
- 许可原文：`third_party/ggt/LICENSE.txt`；来源记录：`third_party/ggt/PROVENANCE.json`；对应 README：`third_party/ggt/UPSTREAM_README.md`。

纳入工程的是实际源代码：配置资源、`game_settings_config.gd`、场景数据/历史、`resource_multithread_loader.gd`，不是空壳占位或仅列出依赖。MIT 版权和许可文本随源码保留。原模板演示内容、调试 UI 和插件安装器不进入运行依赖。

## 运行时接线

Autoload 顺序如下（在 `project.godot` 注册）：

```ini
GGT="*res://framework/scene_router.gd"
GameSettings="*res://framework/settings.gd"
App="*res://services/app.gd"
```

`framework/scene_router.gd` 实际调用上游多线程资源加载器、场景历史和配置资源；本工程适配器负责淡入淡出、暂停恢复与错误信号。桌面使用上游线程加载逻辑，Web 保留上游无额外工作线程路径。

```gdscript
GGT.change_scene("res://scenes/studio.tscn", {"mode": "new_run"})
await GGT.scene_transition_finished
var params = GGT.get_current_scene_data().params
GGT.restart_scene()
GGT.restart_scene_with_params({"mode": "retry"})
var busy = GGT.is_changing_scene()
```

可监听 `scene_transition_started(path, params)`、`scene_transition_finished`、`scene_load_failed(path)`。切换过程忽略重复请求，避免多个 UI 点击触发重叠加载。

`framework/settings.gd` 继承上游 `game_settings_config.gd`，配置保存在 `user://settings.cfg`；扩展线性主音量、简体中文默认值、减少动画选项及无界面测试支持。`SFX` 和 `BGM` 总线会在初始化时确保存在。

```gdscript
var volume = GameSettings.get_value("audio", "master_volume", 0.5)
GameSettings.set_value("audio", "master_volume", 0.7)
GameSettings.set_value("gfx", "fullscreen", true)
GameSettings.set_value("accessibility", "reduced_motion", true)
var result: Error = GameSettings.save()
```

`set_value` 立即应用主音量、全屏、垂直同步和帧率上限；`save` 显式持久化，并返回错误码。主音量使用 0–1 范围，适配器转换成上游分贝配置。动画控件读取 `accessibility/reduced_motion`。玩法存档、解锁进度和卡牌规则由独立的应用/玩法层管理，不写进框架配置。

## 对上游的局部修改

1. 将 `res://addons/ggt-core/` 路径调整为 `res://third_party/ggt/core/`，去掉迁移后失效的脚本外部 UID。
2. 修复加载器缓存分支没有发出 `resource_loaded` 的问题；重复进入已缓存场景也会完成切换。
3. 加载失败或线程启动失败时发出空结果，令适配器能够恢复转场状态。

项目适配代码集中在 `framework/`。后续升级先比较固定提交与候选版本，保留上述修复，再跑验证；不随上游主分支自动更新。

## 验证命令

先由编辑器完成一次导入，再执行：

```powershell
& 'D:/Desktop/Godot_v4.7.2-stable_mono_win64/Godot_v4.7.2-stable_mono_win64_console.exe' --headless --path 'D:/casual/off-center-record/代码区/雨夜录音室Godot' --script res://framework/framework_smoke.gd -- --qa
```

验证覆盖配置读写及恢复、音量总线应用、实际 GGT 线程场景加载、缓存场景再次加载、参数历史和暂停状态恢复。`--qa` 将设置隔离为 `user://qa_settings.cfg`，避免改动正常试玩设置。成功标记为 `FRAMEWORK_SMOKE_OK`。

这是单机游戏基础服务选型与集成，不包含 Steamworks SDK 或抖音/微信平台 SDK。Steam 发布和小游戏运行环境适配继续通过平台接口接入，不改变编曲规则层。
