# 海岸采样器三维检视

双击 `index.html` 打开检视器。运行时只读本地文件，无需启动服务器。浏览器需支持 WebGL 2 和 DecompressionStream。建议使用启用硬件加速的 Chrome 或 Edge。

## 查看与导出

- 顶栏可切换采样器、录音室、唱机、效果器和乐器。链接可加 `?model=studio`，也可指定 `sampler`、`turntable`、`pedals` 或 `band`。
- 左键拖动旋转，右键拖动平移，滚轮缩放。触屏支持单指旋转和双指缩放、平移。
- 单击模型或列表选取部件。分组模式适合查看整张卡匣或整台设备，网格模式支持按材质查找。双击选中部件或按 F 聚焦，按 R 切换自动旋转。
- 点击「隔离所选」隐藏其他部件。「显示全部」恢复默认取景并清除选取。Esc 可取消选取或退出隔离。
- 「导出 PNG」直接渲染 1920 × 1080 静帧，保留灯光、背景和隔离状态，隐藏操作界面与选取高亮。预设视角会按导出画幅重新取景。选择「透明」可导出透明背景，地面接影同步隐藏。
- 「下载 GLB」保存当前模型的原始完整文件。检视过程中的灯光、相机与选取状态仅用于预览。

## 更新模型

在本目录运行以下命令。打包脚本仅使用 Node.js 内置模块。

```powershell
node pack.mjs
```

单独更新唱机和效果器可运行 `node pack.mjs turntable pedals`。原始路径见 `catalog.mjs`。请导出内嵌资源的 GLB 2.0，关闭 Draco、Meshopt 和 KTX2。脚本会将每个模型独立压缩并写入 `data/`。本地页面只会载入当前选中的包。更新完成后重新打开页面即可。

## 开发与校验

使用 Three.js 0.180.0、esbuild 和 Node.js 22。开发脚本优先查找同一工作区的依赖。迁移目录后可通过 `THREE_DIR` 指向 three 包目录，通过 `ESBUILD_DIR` 指向 esbuild 包目录。

```powershell
node build.mjs
node check.mjs
```

修改渲染源码或模型目录配置后用 `build.mjs` 重建本地脚本 `viewer.min.js`。检查脚本会逐字节比对打包数据与原始 GLB，通过 GLTFLoader 解析几何并校验相机取景边界。Node 侧只检查内嵌贴图数据存在，实际贴图显示与 GPU 渲染需在浏览器验收。

Three.js 及其附加模块的 MIT 许可见 [THREE-LICENSE.txt](THREE-LICENSE.txt)。
