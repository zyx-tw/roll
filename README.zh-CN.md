<!-- 翻译自 README.md -->

<div align="center">

<h1>roll</h1>

<p><strong>照片和视频放在自己的服务器，每个人一条私人时间轴。</strong></p>

[English](README.md) | [繁體中文](README.zh-TW.md) | **简体中文**

</div>

把手机里的原档拷贝到服务器。roll 读取原档、做小预览，排成一条由新到旧的时间轴。每个人用 passkey 登录，只看得到自己的照片。

## 功能

- **用 passkey 登录**：Touch ID 或 Face ID，不用密码。
- **邀请一个人**：一次性链接替一个帐号注册 passkey。
- **用 iOS App**：时间轴、查看和上传都在 App 里，网页只用来登录和注册 passkey。
- **浏览时间轴**：依拍摄顺序的瀑布墙，卷动时分页加载。
- **一个框搜索**：日期（`4/15`、`2026 年 4 月`）、城市（`京都`、`Kyoto`）、国家（`日本`）和类型（`自拍`、`截屏`、`视频`、`原况`、`全景`）可以一起用。
- **语意搜索**：其他字词会找出画面相符的照片和视频片段（`海边`、`京都拉面`），照片里有这段文字的排最前面（截屏、菜单、车票）。
- **为人物命名**：同一个人的脸会自动分成一组，命名一次，之后用名字就找得到他的所有照片（`妈妈`、`妈妈 京都`）。
- **标题与说明**：替照片加标题和说明，搜索会先找这两栏。
- **相册**：把照片放进有名字的相册，删除相册不会删照片。
- **上传**：App 从「照片」送出原档，一个比特都不改。
- **删除**：照片移到 `<user>/.trash/<日期>/`，从时间轴消失。
- **保留 iPhone 格式**：HEIC 照片、HEVC 视频和原况照片照原样播放。

## 快速开始

```sh
bun install
bun run build
bun server/index.ts invite loki Loki
bun run start
```

打开印出的链接，注册 passkey，再从 iOS App 登录。把照片拷贝到 `data/library/loki/`，下一次扫描就会出现。

## 使用方式

1. 在服务器上运行 `bun build/server.js invite <用户 id> <名字>`。
2. 把印出的链接传给对方。链接只能用 1 次，7 天内有效。
3. 用 rsync 把对方的原档拷贝到 `/srv/roll/library/<用户 id>/`。
4. 等下一次扫描（每 15 分钟），或重新启动服务。

## 设置

| 变量 | 用途 | 预设 |
|-----|------|------|
| `ROLL_ORIGIN` | 网站来源，也是 passkey 的 RP ID | `http://localhost:8080` |
| `ROLL_DATA` | 数据库、预览和图库的文件夹 | `./data` |
| `ROLL_LIBRARY` | 原档，每人一个文件夹 | `<ROLL_DATA>/library` |
| `ROLL_DIST` | 建置好的网页 | `./dist` |
| `ROLL_PORT` | 监听端口 | `8080` |
| `ROLL_SCAN_MINUTES` | 两次扫描间隔的分钟数 | `15` |
| `ROLL_WORKERS` | 同时制作的预览数 | `2` |
| `ROLL_GEONAMES` | GeoNames 的 `cities1000.txt`，用来查城市名称 | `<ROLL_DATA>/geo/cities1000.txt` |
| `ROLL_RESERVE_GB` | 上传后至少要留下的磁盘空间 | `10` |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | OTLP/HTTP JSON 记录送往的位置 | 关闭 |

## 运作方式

扫描会走过每个人的文件夹。exiftool 读拍摄时间和 GPS，vips 做 2048 px 和 640 px 两种 WebP。视频先用 ffmpeg 取第一格。同名的照片和视频视为原况照片。每次 API 查找都同时比对照片 id 和登录的用户。

## 开发

```sh
git clone https://github.com/zyx-tw/roll && cd roll
bun install
bun test server && bun run typecheck && bun run lint
```

`scripts/deploy.sh` 会测试、建置并部署到服务器。

## 授权

[MIT](LICENSE)
