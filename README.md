# 《南涧没有咖啡》官方网站与公开发行页

《南涧没有咖啡》是一款以云南南涧为舞台的县域生活叙事游戏。玩家扮演大学毕业后来到南涧县政府参与咖啡项目的孟远，在四年、十六个季度里开会、上山、走访农户，也在县城里吃饭、打球、认路和见人。

官网：<https://guangnianye.github.io/nanjian-no-coffee-release/>

## v0.1.0 公开发行

安装包通过 GitHub Releases 分发，不提交到 Git 分支。玩家点按官网或 Release 附件即可直接下载，不需要登录 GitHub。

| 平台 | 文件 | 大小 | SHA-256 |
| --- | --- | ---: | --- |
| Windows 10 / 11 x64 | `NanjianNoCoffee-0.1.0-Windows-x64-Setup.exe` | 1,948,796,155 字节（约 1.815 GiB） | `0956fdf03e5a99818aa8f8f704db1613f4a0f5f6d5888c624ab168dfd06c76e7` |
| macOS Universal | `NanjianNoCoffee-0.1.0-macOS-universal.zip` | 2,011,788,640 字节（约 1.874 GiB） | `44150236331a017e444730d01795cd0b16bbedbd65820a25a63f4d1af3e53c15` |

两个安装包都已自带运行环境，玩家不需要安装 Godot 或 .NET。Windows 安装包未做发行者签名；macOS 包使用临时签名，尚未完成 Apple 公证，也未在真实 Mac 上完成启动验证。

- [v0.1.0 GitHub Release](https://github.com/guangnianye/nanjian-no-coffee-release/releases/tag/v0.1.0)
- [Issue 反馈](https://github.com/guangnianye/nanjian-no-coffee-release/issues/new/choose)

## 本地预览

本站是无需构建的静态站点：`index.html` + `assets/css/styles.css` + `assets/js/config.js` + `assets/js/app.js`，二维码生成库已本地打包，不依赖外部 CDN。

页面以“南涧县域小报”为视觉线索：点按开场封面后先落在「影像」，再依次为「南涧四年」「今天没什么事，出来吗」「人物群像」「两秒钟的南涧」「游戏原声」，随后进入报尾的发行、反馈与分享栏。画册默认优先展示剧情插画。首页封面与报尾都提供 Windows、macOS 完整安装包的直接下载入口。

```powershell
python -m http.server 8080
```

然后打开 <http://127.0.0.1:8080/>。直接双击 `index.html` 也可预览，但建议用本地 HTTP 服务检查音频与相对路径。

GitHub Pages 对 HTML、CSS 与 JS 默认缓存约 10 分钟。发布样式或交互改动时，同步更新 `index.html` 中 `styles.css`、`config.js`、`app.js` 的 `?v=` 版本号；浏览器仍留有旧页面时按其一次强制刷新即可。

## 更新指南

所有经常变动的信息集中在 [`assets/js/config.js`](assets/js/config.js)：

| 要更新的内容 | 配置位置 |
| --- | --- |
| 新版本号、发布日期、大小、SHA-256、完整包下载地址、更新日志 | `downloads` |
| 备用网盘地址 | `downloads.backup.url`；未启用时保持 `null` |
| 分卷下载（仅在大文件确需分卷时） | 对应平台的 `parts`，每项写 `label`、`fileName`、`url`、`sizeBytes`、`sha256` |
| 实机截图 | `gallery.tabs` 中 `id: "screenshots"` 的 `items`；`size` 控制拼贴占比 |
| 剧情插画、场景美术 | `gallery.tabs` 中 `illustrations`、`scenes` 的 `items`；`scenes` 使用四列图谱，`plate: true` 用于透明建筑与道具图 |
| 宣传片、实机演示 | `gallery.films`；文件直链填 `src` 并设 `type: "file"`，嵌入页设 `type: "iframe"`，可选 `poster` |
| 游戏应用图标 | `brand.gameIcon.src` 与 `alt`，同时替换 `assets/images/brand/game-icon.png` |
| 制作团队、反馈入口、分享文案 | `team`、`feedback`、`share` |

### 发布新安装包

1. 在 GitHub 新建与版本一致的 Release 标签，例如 `v0.2.0`，上传完整安装包作为 Release 附件；不要把大型安装包提交到 `main`。
2. 将 Release 附件的 `browser_download_url`、发布日期、字节数、SHA-256 填入 `downloads.platforms`，把 `status` 改为 `published`。
3. 更新 `downloads.version`、`releaseName`、`summary`、`releasesPage` 与 `changelog`。
4. 默认目标是让玩家直接下载完整安装包。只有单个文件超过托管限制时才启用 `parts`；不要在同版完整包可用时把分卷当作唯一入口。

### 更新视频

将视频上传到可信的静态文件或视频托管位置，在 `gallery.films` 对应条目中填写：

```js
{
  id: "trailer",
  type: "file", // 或 "iframe"
  src: "https://……/trailer.mp4",
  poster: "assets/images/editorial/trailer-poster.webp"
}
```

影像区保持两栏：左侧为 57.5 秒的宣传片《这里将有咖啡》，右侧为 55.9 秒完整实机演示。两段默认播放站内 720p30、H.264/AAC、启用 `faststart` 的流畅版本（约 12.5 MB 与 8.7 MB），点开后都在弹窗内直接播放并保留原声。宣传片原始 1080p30 文件（约 103 MB）继续作为 GitHub Release `v0.1.0` 附件原样保存，播放器左上角提供“下载原画”入口。

视频采用分级预热：开场时只预载元数据；鼠标悬停、手指按下或键盘聚焦卡片后，才开始准备播放缓冲；点击时复用已预热的同一个 `<video>` 元素。打开视频时会暂停网页配乐，并关闭弹窗背景的模糊滤镜，避免持续占用 GPU。

### 更新截图与插画

原图先压缩为 WebP（建议最长边 1400–1600 px，质量 80–86），再按用途放入 `assets/images/screenshots/`、`illustrations/`、`scenes/`、`buildings/`、`props/` 或 `locations/`，并在 `config.js` 对应分类追加对象：

```js
{ id: "shot-01", src: "assets/images/screenshots/shot-01.webp", title: "画面标题", caption: "面向玩家的一句话说明", alt: "无障碍描述" }
```

画册标题与说明保持玩家视角，不写素材来源、制作状态或内部备注。

## 目录

```text
index.html                  页面语义结构
assets/css/styles.css       全部样式与响应式
assets/js/config.js         集中配置（版本、下载、画廊、视频、原声、人物等）
assets/js/app.js            交互逻辑
assets/images/brand/        标题 Logo、咖啡枝应用图标
assets/images/screenshots/  18 张最新版实机画面
assets/images/illustrations/ 12 张剧情插画
assets/images/scenes/       8 张环境场景美术
assets/images/buildings/    6 张透明建筑美术
assets/images/props/        6 张透明道具美术
assets/images/locations/    地图地点配图
assets/images/editorial/    首页主菜单封面、开场抵达南涧插画
assets/images/portraits/    六位主要人物原版立绘裁切
assets/video/               两段 720p30 流畅播放版（宣传片与实机演示）
assets/audio/               两首项目原创配乐（OGG + MP3 兼容）
assets/vendor/              qrcode-generator 1.4.4（MIT）
assets/images/og-cover.jpg  社交分享预览图 1200×630
.github/ISSUE_TEMPLATE/     Bug 与体验建议模板
```

## 内容与技术核对

- 游戏版本 `0.1.0`、四年十六季、前十五季每季 600 秒、第四年夏不计时、23 种结局均核对自项目代码与配置。
- 两首配乐为项目原创，无外部录音采样；只使用运营与制作团队可公开的筛选素材。
- 官网不包含游戏源码、完整剧本、内部开发资料或未清权素材。
- 站点全部使用相对资源路径，兼容 GitHub Pages 项目级子路径；`.nojekyll` 已启用。
- 桌面 1440 px、平板 820 px、手机 390 px 已实际渲染检查；动画遵循 `prefers-reduced-motion`。

素材筛选记录见 [`docs/ASSET_LICENSES.md`](docs/ASSET_LICENSES.md)。
