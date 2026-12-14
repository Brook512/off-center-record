# 海岸采样器 · 立体资产

`sampler.blend` 保留 781 个可编辑模型网格，另有独立的预览台面、灯光和相机。乐器、屏幕音块、海岸小景和字形均为网格。打开成品无需加载字体、图片或其他外部文件。中文已转为轮廓，改字可编辑 `build.py` 后重建。

`sampler.glb` 含整机和五个卡匣。共 158,724 个三角面、42 个节点、38 种材质和 141 个绘制分组，约 3.37 MB。每个可动部件下的静态网格已经合并，灯光、台面、相机和预览姿态未导出。使用 Three.js 的 GLTFLoader 即可读取，建议给金属材质提供环境光照和反射。模型没有预烘焙动画，游戏可直接控制下列节点。

## Three.js 节点

根节点为 `Sampler`。X 向右，Y 向上，Z 指向卡匣一侧。整机含线材约宽 16.63、高 2.34、深 9.78 个场景单位。Blender 中 Z 向上。

| 节点 | 用途 |
| --- | --- |
| `Cart_1` 至 `Cart_5` | 从左到右依次为碎拍小鼓、放克贝斯、分解键盘、齐奏小号、切分康加鼓。安装点局部 Y 为 0.52，向 +Y 抬升。 |
| `Key_1` 至 `Key_5` | 顶部预设按键和指示灯，沿 −Y 压下约 0.05。 |
| `Play`、`Loop`、`Record` | 播放暂停、循环、录制。沿 −Y 压下约 0.06。 |
| `Knob`、`VU_Needle` | 分别绕自身 Y 轴转动。指针已带静态偏角。 |
| `Tape`、`Tape_L`、`Tape_R` | 整盘磁带可抽出，两个子节点可绕各自 Y 轴转动。 |
| `Playhead` | 沿局部 X 扫过时间轴，可取 −3.26 到 4.93。 |
| `Cards` | 左下角整叠卡片，可向 +Y 抽出。 |

`cart_1.glb` 到 `cart_5.glb` 为独立卡匣，保留对应的 `Cart_*` 节点并将安装点移至原点。所有 GLB 已回读，独立版与整机对应卡匣的局部包围盒一致。

## 预览与重建

`preview.png` 是原生 1920 × 1080 的 Cycles 斜俯视验收图。默认模型中卡匣全部平放。要在 Three.js 中复现键盘抬升姿态，可在模型刚载入时执行一次以下代码。

```js
const keyboard = gltf.scene.getObjectByName('Cart_3')
keyboard.position.y += 0.62
keyboard.position.z -= 0.26
keyboard.rotation.set(-0.025, 0.089, -0.065, 'YZX')
```

用 Blender 5.1 在本目录运行以下 PowerShell 命令会重建并覆盖同名模型和预览图。脚本使用 Windows 等线粗体生成轮廓，其他环境可将 `fontpath` 指向本机中文字体。命令末尾的参数字符串加上 `-- skip-render` 可跳过渲染。

```powershell
Start-Process -FilePath 'D:/Blender Foundation/Blender 5.1/blender.exe' -WindowStyle Hidden -Wait -ArgumentList '--background --factory-startup --python-exit-code 1 --python build.py'
```
