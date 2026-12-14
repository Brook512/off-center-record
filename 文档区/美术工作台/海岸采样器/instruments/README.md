# 海岸乐队 · 三件台式乐器

`band.blend` 保留 350 个独立模型网格，另设预览台面与灯光。`preview.png` 为原生 1920 × 1080 俯视渲染。

`band.glb` 以 `Band` 为根节点，三件乐器共 81,492 个三角面，约 1.71 MB。Three.js 可通过 `gltf.scene.getObjectByName('Bass')` 等方式分别移动、旋转、隐藏或选中整台乐器。GLB 沿 Y 轴向上，正 Z 方向为面板前侧。

| 乐器 | 父节点 | 组合模型 X 坐标 | 独立模型 |
| --- | --- | ---: | --- |
| 橘色 16 垫鼓机 | `Drums` | −4.85 | `drums.glb` |
| 薄荷色贝斯合成器 | `Bass` | 0 | `bass.glb` |
| 紫色 25 键电钢琴 | `Keys` | 4.85 | `keys.glb` |

三个独立模型均以底面中心为原点。每台乐器在 GLB 中已合并静态部件，单个旋钮、推子、按键的调整请在 Blender 源文件中进行。仪表与指示灯展示静态状态。

在本目录使用 Blender 5.1 运行以下 PowerShell 命令会覆盖同名输出文件。仅重建脚本使用系统等线粗体，成品已将字形转换为网格。

```powershell
Start-Process -FilePath 'D:/Blender Foundation/Blender 5.1/blender.exe' -ArgumentList '--background --factory-startup --python-exit-code 1 --python build.py' -Wait -WindowStyle Hidden
```
