# 雨夜录音室 · Rainy Night Records

**用卡牌编排一首歌，把这个雨夜录成自己的唱片。**

固定主旋律，选择预设伴奏；在有限轨道里搭配乐器与乐句，完成五段连续音乐。一个以音乐编排为核心的卡牌构筑 Roguelite 开发试玩项目。

`Godot 4.7.2` · `GDScript` · `GL Compatibility` · `Windows` · `0.7 开发试玩版`

[运行原生版本](#运行原生版本) · [网页原型（较早版本）](https://rainy-night-record-studio.excellentlyric16.chatgpt.site/) · [AI 工作流](#参考图驱动的-ai-工作流) · [代码架构](#代码架构) · [验收记录](文档区/美术接入验收-20261204/最终验收结论.txt)

## 玩法，看这三段

### 01 · 选一张牌，听见编配变化

![实机：选择乐句，虚线预告新编配，在小节边界接入伴奏](docs/media/gameplay-live-arrangement.gif)

点卡加入伴奏。试听中，**虚线表示待接入，实线表示实际发声**；变化在可用的小节边界生效，音乐不会因为一次点击被直接打断。

### 02 · 主句接尾句，多一轨就多一种取舍

![实机：同乐器的主句与尾句占用两轨，在最后完整小节衔接](docs/media/gameplay-phrase-tail.gif)

新委托支持同乐器的 **主句 → 尾句**：各占一轨，尾句只在最后一个完整小节演奏。两轨做主尾会让出第二件乐器的位置；扩到三轨，才能兼顾衔接与另一种音色。

### 03 · 获得设备，才有对应的牌

![实机：段间选择电钢琴，解锁四张键盘乐句并接入新伴奏](docs/media/gameplay-unlock.gif)

初始只有鼓组、贝斯与两条伴奏轨。电钢琴解锁自己的四张乐句，扩轨增加编配空间；设备、牌池与构筑直接关联。

> GIF 为原生 1920×1080 游戏视口的连续采集，展示版压缩至 1280×720／10 fps，无声音。三个片段使用合法测试局展示特定机制，不是连续完整一局；[采集记录](docs/media/gameplay-capture-manifest.json)保留真实等待、时序及来源。

当前可玩内容：**11 张唱片、3 件乐器、12 种乐句、每首 5 段**，包含自由录音、客人委托、段间整备、作品收藏与回放。经典曲目是主题节选，不是完整原作；各唱片有独立场景与局部动态。

## 参考图驱动的 AI 工作流

![参考图驱动的 AI 工作流：人确定目标与参考，多角色评审、独立素材生成、Godot接入、实机对照和失败回修](docs/media/reference-driven-ai-workflow.png)

参考图持续约束构图、材质、器材结构和视觉层级。原图、拆分素材与实机效果分别保存，先确定美术意图，再实现对应的动画和材质。

- **人负责目标与取舍**：玩法方向、参考图选择、风格与验收要求。
- **AI 协作产出与评审**：美术、策划、TA 和独立 QA 角色分工；图像生成制作模块、图标和场景层。
- **程序保留可核验记录**：素材清单与 SHA、真实视口截图、输入检查、导出资源审计、具体安装包的验收结果。

[可编辑 SVG](docs/media/reference-driven-ai-workflow.svg) · [素材清单](代码区/雨夜录音室Godot/assets/ui-kit/manifest.json) · [逐曲动态方案](文档区/歌曲动态场景评审-20261204) · [独立验收结论](文档区/美术接入验收-20261204/final-acceptance.json)

## 代码架构

![Godot代码架构：交互驱动规则，共享音符数据连接合成、谱线、计分与回放；实际音频时钟反馈可视状态](docs/media/game-architecture.png)

| 工程问题 | 实现方式 | 代码入口 |
| --- | --- | --- |
| 声音、谱线与规则如何保持一致？ | 共享音符入口；主尾规则按真实小节映射裁切，保留弱起与不同拍号语义。 | [MusicScore](代码区/雨夜录音室Godot/core/music_score.gd)、[PhraseResolver](代码区/雨夜录音室Godot/core/phrase_resolver.gd) |
| 点击后，怎样表现还没响起的变化？ | 分离目标编配与已生效编配，在小节边界提交；实际音频时钟驱动播放头与发声状态。 | [StudioAudio](代码区/雨夜录音室Godot/audio/studio_audio.gd)、[TrackView](代码区/雨夜录音室Godot/ui/track_view.gd) |
| 换皮肤时，怎样保留交互和状态？ | 贴图、命中区域与反馈分开；素材清单管理透明区域，shader 实现谱线、透视卡牌及局部场景动态。 | [ArtUI](代码区/雨夜录音室Godot/ui/art_ui.gd)、[AlbumEnvironment](代码区/雨夜录音室Godot/ui/album_environment.gd)、[Shaders](代码区/雨夜录音室Godot/shaders) |
| 新规则上线后，旧作品如何回放？ | 保留版本化规则与存档校验；临时文件写入、备份回退，收藏记录保留曲目与编配身份。 | [ArrangementRun](代码区/雨夜录音室Godot/core/arrangement_run.gd)、[App](代码区/雨夜录音室Godot/services/app.gd) |

[可编辑 SVG](docs/media/game-architecture.svg) · [原生工程说明](代码区/雨夜录音室Godot/README.md) · [开源框架集成说明](代码区/雨夜录音室Godot/FRAMEWORK.md) · [项目经历与面试要点](docs/PORTFOLIO.md)

## 运行原生版本

在 Windows 安装 Git LFS 和 Godot 后，从仓库根目录执行。当前验收环境为 **Godot 4.7.2**；项目使用 GDScript，不要求 C# 项目。

```powershell
git clone https://github.com/Brook512/off-center-record.git
cd off-center-record
git lfs pull

# Godot 已加入 PATH；也可把 godot 换成实际可执行文件路径。
godot --path "代码区/雨夜录音室Godot" --import
godot --path "代码区/雨夜录音室Godot"
```

进入店门 → 选唱片 → 自由录音或客人委托 → 选牌试听 → 录制本段 → 段间整备 → 完成并收藏作品。

Windows 导出使用工程内的 `build_windows.ps1`，可用 `GODOT_BIN` 指定引擎路径；导出模板需与引擎版本一致。构建包含必要许可，并审计运行资源。[完整启动与构建说明](代码区/雨夜录音室Godot/README.md#启动)。仓库不包含本地 EXE 与历史构建包。

## 验证与项目边界

0.7 美术接入包已通过 **27 项独立 AI QA 必验项**，归档 **133 张原生实机截图**，三套流程采集共 **571 项运行检查断言通过**，另核验实际 Windows EXE 启动、退出与存档保护。

这些数字分别代表验收项、截图和检查断言，不是玩家人数、独立测试用例数或游戏完成率。[最终证据](文档区/美术接入验收-20261204/integration-release.json)绑定具体 EXE SHA，并区分实际看图、差异继承和程序检查。

项目由个人主导玩法与视觉方向，使用 AI agents 协作实现、生成素材和评审。当前仍为开发试玩版，尚未完成 Steam 发行、真人听感及外部玩家验证；这些是后续工作。

## 来源与许可

- 基础框架使用 Godot 与 Crystal Bit GGT 的 MIT 组件，保留[来源与修改记录](代码区/雨夜录音室Godot/FRAMEWORK.md)。
- 中文和数字字体使用本地免费字体子集，附 [OFL 许可](代码区/雨夜录音室Godot/assets/fonts)。
- 曲目使用自制合成音色；每首经典节选的实际谱源、改编范围及许可见 [音乐署名](代码区/雨夜录音室Godot/third_party/music)。
- 本仓库尚未声明统一的项目级 LICENSE；第三方音乐、字体和框架分别遵循各自许可。

更早的 [网页原型](代码区/雨夜像素录音室/README.md) 与 [发行规划](文档区/发行计划/双线开发总计划-20261201.md)作为开发记录保留；当前主线以 Godot 工程为准。
