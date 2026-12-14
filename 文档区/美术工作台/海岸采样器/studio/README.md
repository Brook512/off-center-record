# 海岸录音室

[全景](preview.png) 和 [桌面近景](detail.png) 均由 Blender 5.1.2 的 Cycles 以原生 1920×1080 渲染。全景采用 Main 镜头，近景采用 Hero close。可编辑工程 [studio.blend](studio.blend) 保留独立零件、嵌入贴图、灯光、相机及静态初始摆位。

## 资源选择

| 文件 | 根节点 | 三角面 | 材质 | 内嵌贴图 | 适用场合 |
| --- | --- | ---: | ---: | ---: | --- |
| [studio.glb](studio.glb) | Studio | 416,140 | 39 | 7 | 房间、窗外海湾、家具和整套器材 |
| [turntable.glb](turntable.glb) | Turntable | 87,900 | 18 | 1 | 单独使用唱机 |
| [pedals.glb](pedals.glb) | Pedals | 52,668 | 15 | 0 | 延迟、混响、压缩和失真四台踏板 |

桌面已包含一套唱机和效果器。独立模型以底部中心为原点，放入其他场景时可直接对齐支撑面。GLB 统一使用米、Y 向上、+Z 向前。体量按风格化游戏镜头放大，唱机宽 1.66 m，四踏板总宽约 1.59 m。文字均为几何，木纹、布料与皮革使用内嵌颜色贴图，金属和玻璃使用 PBR 材质。Blender 保留细节凹凸节点，浏览器中的光泽与织纹会随环境光和渲染器变化。

## Three.js 接入

用 GLTFLoader 加载并将返回的 scene 加入场景。GLB 不含相机、实时灯光、音频或预制动画。全景取景建议如下。

```js
const camera = new THREE.PerspectiveCamera(29.39496, 16 / 9, 0.02, 100)
camera.position.set(0.33, 4.35, 5.55)
camera.lookAt(0, 1.42, 0)
```

使用暖白方向光、半球环境光及反射环境。窗光可放在 (-1.66, 3.11, -1.21)，灯罩下可放暖黄点光源 (-1.76, 1.52, 0.12)。方向光建议从 (-3, 4.2, -2.32) 照向桌面。需要阴影时同时启用光源、模型和渲染器阴影选项。窗外用近距离几何搭景，适合正面和轻度左右移动。通过 Studio 下的 Bay 组可整体隐藏海湾，更换其他远景。Room、Desk、Furniture、Accessories 分别管理房间、木桌、家具与台灯音箱等物件。

## 交互节点

| 节点 | 建议动作 |
| --- | --- |
| Turntable → Platter → Vinyl | 整个 Platter 绕局部 Y 轴旋转。唱片随盘转动，唱机中轴保持固定。 |
| ArmBase | 固定支点。 |
| ArmSwing → ArmLift → Cartridge → Stylus | ArmSwing 绕 Y 扫臂，ArmLift 绕 X 抬针。唱头与针尖保持父子关系。初始位即落针位。 |
| DeckControls → Pitch、RPM33、RPM45、StartStop | 旋钮绕 Y 调节，按键沿局部 Y 下压约 0.006 m。Chassis 包含底壳和固定件。 |
| Pedals → Delay、Reverb、Compressor、Drive | 对应薄荷绿延迟、紫罗兰混响、金黄压缩和珊瑚红失真。 |
| 各效果器名 + Switch 或 Knob1 起的序号 | 例如 DelaySwitch 沿 Y 压低 0.008 m，ReverbKnob2 绕 Y 旋转。四款旋钮数依次为 2、3、2、1。 |

下例按本地变换驱动装置。先抬起唱臂，再将唱针送到外轨，落针后随进度向内移动。sweep 与 lift 取值均在 0 到 1。按键位移请从加载时的初值计算，避免逐帧累计。

```js
const platter = gltf.scene.getObjectByName('Platter')
const arm = gltf.scene.getObjectByName('ArmSwing')
const hinge = gltf.scene.getObjectByName('ArmLift')
function updateDeck(dt, rpm, sweep, lift) {
  platter.rotation.y -= (Math.PI * 2 * rpm / 60) * dt
  arm.rotation.y = 0.11 - 0.56 * sweep
  hinge.rotation.x = -0.10 * lift
}
```

GLB 将同一轴心下的固定网格合并，可动空节点均保留。需要修改单颗螺丝、纸标或几何刻度时使用源工程。整景含约 41.6 万三角面，移动端接入前需按目标设备评估绘制与阴影开销。仅需桌面组件时可选用独立 GLB。

## 重建与验证

在此目录用 PowerShell 运行。重建会覆盖同名工程、模型和两张图片。生成过程无需外部图像、字体或联网。

```powershell
$blender = 'D:/Blender Foundation/Blender 5.1/blender.exe'
Start-Process -FilePath $blender -ArgumentList '-b --factory-startup --python-exit-code 1 --python studio.py' -WorkingDirectory $PWD -WindowStyle Hidden -Wait
Start-Process -FilePath $blender -ArgumentList '-b --factory-startup --python-exit-code 1 --python verify.py' -WorkingDirectory $PWD -WindowStyle Hidden -Wait
```

在 studio.py 命令末尾追加 `-- export` 可仅重建工程与 GLB，追加 `-- proof` 可只渲染低采样的原生尺寸 proof.png。重建脚本检查网格变换和 100 处装配接触。[verify.py](verify.py) 重新读入三份 GLB，检查层级、内嵌贴图、网格顶点、针尖和两张 PNG 尺寸。本次回读测得针尖至盘心距离约 0.431 m，落在唱片有效沟纹内。
