# 雨夜录音室 · Godot 原生游戏

当前为 **0.7 美术接入试玩版**。正式路线仍是 Godot + GDScript、Windows/Steam 优先；当前构建尚未达到可售版本验收。

在选定唱片后可选择自由录音或三种客人委托。自由录音与旧作品保持原规则；新委托以四枚印章为目标，第1/3/5段收束，第2/4段展开，从实际伴奏音符判断疏密、错拍、留白或长音。试听与接入已有手牌免费，预算用于新设备、扩轨、设备专精和每段一次的定向换句。普通换句只取抽牌堆；专精可免费换入该设备的抽牌或弃牌。

预算12起，每段收入4；键盘12、扩轨10、专精8、普通换句3。0.5的330局有界策略对照暴露了扩轨价值不足的问题。0.6新委托使用规则2：两张不同的同乐器卡可组成主句→尾句，各占一轨，尾卡只在最后一个完整小节演奏。两轨做主尾会失去第二件伴奏；第三轨可用于主尾＋另一乐器，或三种音色。评分按真实乐器数量计，同器主尾仍只是一件。旧规则1存档、自由录音和旧作品不迁移。

## 本轮已接入

- 新版独立 UI 图像已覆盖主菜单、唱片架、工作台、段间工坊、作品库和设置。文字、点击区域、状态反馈与原始贴图分开；换句先预览真实乐句和费用，再明确确认。
- 十一张唱片分别接入原生 2172×724 的远景，结合独立桌面与局部运动层组成 1920×1080 游戏画面。只缩小独立装饰，不放大旧场景草稿充当高清背景。
- 背景动态按逐曲美术、策划和 TA 方案限定：仅相应窗格细雨、水面或有锚点的枝叶、帘幕等，打开弹层或失焦时暂停；“减少动效”切回静止姿态。场景动态不随点击或得分随意闪烁。
- 本轮按“实际渲染截图 → 独立 QA 对照参考图 → 修复 → 复验”执行。已完成独立验收：27/27 项通过；实际导出包采集 133 张 1920×1080 截图，571 项流程检查通过。[最终验收结论](../../文档区/美术接入验收-20261204/最终验收结论.txt)记录参考图、差异复验和批准的 EXE 哈希。

- 新局五段：初始鼓组/贝斯与两条伴奏轨道，电钢琴解锁对应牌池；三件设备、十二种乐句，第三轨与段间专精。
- 点卡自动接入、同乐器替换、满轨显式选择、撤回；效果器不占伴奏槽。
- 新委托卡底部的“↳ 接尾”是独立操作，悬浮时预览该卡收尾音符。普通点卡替换整个同器组合；撤尾恢复主句全奏，撤主退回整组。录制后两张卡都进入弃牌堆。
- 主尾的互补演奏区间由谱线shader显示，实际音符同时用于试听、计分、记录与回放；小节边界按每首歌真实拍号计算，弱起不充当一个完整小节。
- 《雨夜行记》：120 BPM，五段共40秒，沿用网页已验证的原创音乐和规则。
- 《D大调卡农》：84 BPM，第一小提琴主题与变奏节选，源谱第3—22小节，五段共约57.14秒。不是整部原作，也不是第三方演奏录音。
- 曲目、音频时钟、评分和shader谱线读取同一曲目数据；谱线保留32分音符的位置。
- 五段作品收藏、继续录音和连续回放。新收藏存储完整已验证run及曲目身份；旧v1四段存档与作品仍按旧曲目和旧规则读取。
- 原生工作台接入既有图像生成的纸艺模块、十首经典的封面/场景/卡面，三件真实设备槽；沿用本地免费字体并保留许可证。
- 试听中的换牌、撤回与效果器由采样时钟在小节边界接入；目标编配立即保存，实线保留实际发声的编配，琥珀虚线标记待接入内容。准备或排队期间不能提前录制。
- 暂停立即静音，最新编配准备完成后静默接入；再次播放才响起。冷合成或超过音频缓冲提交期限的编辑顺延下一可用小节。
- 首局四步非阻断提示根据实际试听/录制/成长推进，可跳过或在设置重开；七种轻量程序合成操作音效走SFX总线，可关闭。
- 退出前保存并等待音频资源实际释放；保存失败显示重试提示。生成器由播放实例持有到混音结束，缓冲欠载后校正内容时钟，避免恢复试听卡死及谱线持续超前。

十首经典已接入实际五段谱面：《卡农》《致爱丽丝》《土耳其进行曲》《月光》《演艺人》《降E大调夜曲》《春》《蓝色多瑙河》《天鹅》《糖梅仙子之舞》。均为约20—57秒主题节选，不是完整原作；蓝色多瑙河使用明确标注的简化主题，天鹅取有许可的改编谱。长篇编配、长期解锁、局内经济/事件、构筑深度、音色混音和完整美术收敛继续开发。

3/8、9/8、12/8与弱起读取真实小节映射，换牌、计分和谱线共享数据；复音谱面按实际音符显示，跨段延音保留相位和包络，末段截取处正常收音。卡面展示实际乐句名，旧存档按稳定ID恢复最新文案。

## 启动

引擎：`D:/Desktop/Godot_v4.7.2-stable_mono_win64/Godot_v4.7.2-stable_mono_win64.exe`。

- 双击 `启动游戏.cmd` 从源码打开主菜单；点击唱片图标进入唱片架，在十一张可玩唱片之间选择后开始。
- 双击 `启动全屏试玩.cmd` 运行导出程序；解压包内对应 `PlayFullscreen.cmd`。它通过自定义参数 `-- --fullscreen` 临时覆盖窗口偏好，不改写保存的偏好。
- 双击 `编辑工程.cmd` 打开工程。
- 双击 `导出Windows.cmd` 导入、构建并审计Windows包。
- `builds/windows64/RainyNightRecords.exe` 是导出程序；以旁边 `BUILD_MANIFEST.json` 的版本、日期、哈希确认构建，不能借旧包代替新版验收。
- `builds/RainyNightRecords-Windows-x64.zip` 为完整交付包，附试玩说明与音乐、字体、引擎许可。

代码不依赖C#，Mono版编辑器只作为当前已安装的引擎。设计画布1920×1080；QA截图会进入原生全屏后捕获，不将窗口管理器缩小后的截图放大。0.7 的十一套新工作台远景和桌面分别为原生2172×724，按1:1裁出画面；透明小件按可见边界缩小排布。旧版兼容资源与1672×941参考草稿仍保留作历史记录，不作为本轮原生背景的分辨率依据。

## 数据和存档

- `content/songs.json`：实际可播放曲目元数据；`content/scores/`：音符、和声和段落数据。
- `content/playtest_catalog.json`：新版十二牌和三设备；`content/catalog.json`：旧版兼容内容，禁止直接删除。
- `core/arrangement_run.gd`：确定性规则、schema3委托行动重放、schema2自由录音与schema1旧版兼容。
- `core/session_rules.gd`：冻结的委托规则v1，真实音符指标、段落曲线和预算；未来改规则必须保留旧版验证语义。
- `core/session_rules_v2.gd`、`core/phrase_resolver.gd`：新委托的主尾编配、按有效乐器计数和确定性音符裁切；尾句无起音或没有实际变化时明确拒绝。
- `core/music_score.gd`、`core/song_catalog.gd`：统一音乐事件与时钟。
- `audio/studio_audio.gd`：自制PCM音色、监听效果、整首连续回放。
- `audio/ui_feedback.gd`：缓存短PCM、四声部上限、真实按钮输入反馈与悬浮限频。
- `ui/`、`shaders/`：独立Control界面、卡牌透视和谱线shader。
- `assets/ui-kit/manifest.json`：独立 UI 图像清单、原始尺寸和透明可见区域；运行时 AtlasTexture 裁取，不改写源图。
- `content/album_environments.json`、`ui/album_environment.gd`：十一套场景分层、锚点、局部材质和受控动态时钟。
- `content/paper_skin.json`：旧版兼容皮肤与区域；原图未裁切改写。
- `services/app.gd`：版本化保存、备份、作品库与流程。

正常存档位于 `%APPDATA%/RainyNightRecords/`。测试使用 `--qa` 和临时前缀，不覆盖正式试玩存档。新局需要确认替代当前录音；已收藏作品保留。不要把音乐ID与美术主题ID混用。

## 音乐与字体来源

卡农实际采用 **Mutopia 2047，Michael Fischer v. Mollard，CC BY 4.0** 的完整三小提琴与低音谱，从第一小提琴提取连续20小节，并改变演奏速度、发音时长和伴奏。早期选曲目录里的Mutopia1700单小提琴改编没有用于这个关卡。

`third_party/music/<song-id>/CREDITS.txt`（卡农为ATTRIBUTION.txt）记录各自实际来源、改编范围与许可；`mutopia-2047/` 保存许可、源文件、下载来源和SHA-256。Windows交付目录旁附 `MusicCredits/`，使谱源及改编数据可独立取得。所有发声由本地代码合成，没有使用商业音乐平台的演奏或第三方采样。当前没有宣称完成真人听感验收或全球发行清权。

字体复用已重命名的本地WOFF2子集：霞鹜文楷、Noto Sans SC、Barlow Semi Condensed，SIL OFL 1.1；来源和改动见 `assets/fonts/`，外部交付旁附 `FontCredits/`。Godot支持WOFF2动态字体。软件许可：Godot/MIT、固定版本Crystal Bit GGT/MIT；完整说明见 `FRAMEWORK.md` 和 `third_party/`。

## 验证

以下均在工程目录执行，使用安装目录下的 `_console.exe`：

```powershell
$godot = 'D:/Desktop/Godot_v4.7.2-stable_mono_win64/Godot_v4.7.2-stable_mono_win64_console.exe'
& $godot --headless --path . --import
& $godot --headless --path . --script res://tests/test_classic_catalog.gd -- --qa
& $godot --headless --path . --script res://tests/test_commission_run.gd -- --qa
& $godot --headless --path . --script res://tests/test_phrase_resolver.gd -- --qa
& $godot --headless --path . --scene res://tests/phrase_flow_runner.tscn -- --qa
& $godot --headless --path . --script res://tests/test_archive_retry_v5.gd -- --qa
& $godot --headless --path . --scene res://tests/session_flow_runner.tscn -- --qa --qa-all-classics
& $godot --headless --path . --scene res://tests/test_classic_runtime.tscn -- --qa
& $godot --headless --path . --script res://tests/test_score_ties.gd -- --qa
& $godot --headless --path . --script res://tests/test_five_section_run.gd -- --qa
& $godot --headless --path . --script res://tests/test_song_music.gd -- --qa
& $godot --headless --path . --script res://tests/test_ui_feedback.gd -- --qa
& $godot --headless --path . --scene res://tests/quantized_interaction_runner.tscn -- --qa
& $godot --headless --path . --scene res://tests/native_release_runner.tscn -- --qa --qa-production-fps --qa-all-classics
& $godot --headless --path . --script res://tests/test_runner.gd -- --qa
& $godot --headless --path . --scene res://tests/integration_runner.tscn -- --qa
& $godot --headless --path . --scene res://tests/input_pipeline_runner.tscn -- --qa
& $godot --headless --path . --script res://audio/test_audio.gd -- --qa
& $godot --headless --path . --script res://framework/framework_smoke.gd -- --qa
& $godot --path . --resolution 1920x1080 -- --qa --studio --song=canon-in-d --capture-exit
```

新旧规则测试分开；旧测试明确选 `before_rain`，保留其四段/Q6语义，不把旧默认断言套到新版。测试需同时检查退出码与ERROR日志。最新证据记录在 `verification/`，音乐可听样片在 `verification/music/`；数字检查不能替代实际听感、低配硬件和外部玩家验证。

0.5源工程规则独立验证见 `verification/session-v5-curve-verification.txt`（12971项、0失败）；生产策略对照见 `session-strategy-production-freeze-v5.json`（330局）。收藏真实写盘故障后重试52项通过，失败不会先污染内存收藏库。实际场景输入、导出包和GUI证据另行核验，不能用规则检查代替。

0.4曲库评估 `verification/native-v4-review-20261204.txt` 的内部加权73.0%作为历史基线保留，不是本版的新评分，也不是玩家满意率或Steam成品完成率。0.4最终包证据和0.2/0.3/0.4版本化ZIP保留；只有与所评EXE哈希一致的日志才能作为该包证据。

0.5最终包（SHA256 `530BE795419A5A2359AA9D8A75027BC1BA54E298CB11C1A6DB161C8A2DC12F3F`）证据见 `verification/final-package-qa-0.5-20261204.json`：委托场景与输入检查915/0，原创/卡农自由录音及旧收藏检查417/0；前期候选包的全十一曲2154/0单独保留，不冒称最终哈希的全曲结果。实际窗口完成《致爱丽丝》五段、专精与新设备购买、收藏及自然回放，12张1920×1080截图见 `native-v5-graphics-diagnostics.json`；部分背景源图仍为1672×941，窗口模式兼容尚未完全验收。

内部Demo加权估分约75%，分项与限制见 `verification/native-v5-review-20261204.txt`，不是Steam完成率。固定版本试玩包为 `builds/releases/RainyNightRecords-0.5.0-commissions.zip`；解压后运行 `PlayFullscreen.cmd`。正式存档未变，先前QA文件已恢复。

本机独占全屏实际EXE已完成致爱丽丝五段录制、收藏与自然回放；保存的窗口偏好没有被启动参数改写。窗口模式曾出现Windows Graphics Capture返回背景色而内部Viewport PNG正常的差异，原因尚未确认；建议以全屏试玩，后续换机区分呈现问题与捕获兼容问题。当前静音QA不代表真人听感评审。

## Windows交付与Steam边界

`build_windows.ps1` 导入、导出Windows x64内嵌PCK、检查运行所需谱数据、许可证、独立 UI 清单及实际裁取区域、十一套环境纹理与材质，并生成哈希manifest及ZIP。测试、截图、制作工具不进入PCK。未代码签名的本地开发包不等于Steam发布版。

完整目标与剩余门槛见 `../../文档区/发行计划/Steam成品验收台账-20261204.txt`。实际从Steam安装启动、自检、商店与构建审核、主体/税务/费用、真人音乐测试、最低配置认证等未完成前，状态保持开发中。
