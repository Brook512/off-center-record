# 偏心唱片 · 海岸采样器

围绕一条主旋律，用乐句卡牌和有限的伴奏轨完成五段录音。当前美术工作台用于调试录音台材质、灯光和动效，早期的玩法实现保存在 Godot 源码中。

[美术工作台](文档区/美术工作台/海岸采样器/) · [录音台操作](文档区/美术工作台/海岸采样器/desk3d/README.md) · [Icon 摄影棚](文档区/美术工作台/海岸采样器/desk3d/BOOTH.md) · [Godot 源码](代码区/雨夜录音室Godot/) · [编曲设计](文档区/编曲肉鸽核心与可扩展布局-v2.md)

![V6 录音台美术师模式下的前后对比](文档区/美术工作台/海岸采样器/checks/3d-artist-split.png)

## 在本地打开 V6

下载并解压当前分支，或用下面的命令只拉取最新版本。

```sh
git clone --depth 1 https://github.com/Brook512/off-center-record.git
```

进入 `文档区/美术工作台/海岸采样器/`，保留文件夹结构，用 Chrome 或 Edge 打开对应页面。三维视图需要 WebGL 2 和 DecompressionStream。

| 想做什么 | 打开的文件 |
| --- | --- |
| 点选设备、调材质、切换灯光、比较效果 | `desk3d/index.html` |
| 调整单件图标的材质与构图 | `desk3d/icons.html` |
| 查看二维录音台与素材入口 | `index.html` |

## 雨夜录音室 · Godot 源码

[工程说明](代码区/雨夜录音室Godot/README.md) · [代码架构图](docs/media/game-architecture.svg) · [框架集成与许可](代码区/雨夜录音室Godot/FRAMEWORK.md)

保留编曲、合成、计分、回放、界面和测试代码。旧版美术、字体、谱面与曲库已移出当前分支，原版游戏需要完整资源才能试玩或导出。V6 工作台可以独立使用。

如需复现旧版，请在独立目录检出[清理前的完整版本](https://github.com/Brook512/off-center-record/tree/1a70ac2e8a62ceaa17169af8069faf1acd76c91c)，并按该版本的说明通过 Git LFS 拉取归档文件。
