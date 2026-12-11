<div align="center">

<h1>roll</h1>

<p><strong>Your photos and videos on your own server, one private timeline per person.</strong></p>

**English** | [繁體中文](README.zh-TW.md) | [简体中文](README.zh-CN.md)

</div>

You copy the originals from a phone to the server. roll reads them, makes small previews and shows them as one timeline, newest first. Each person signs in with a passkey and sees only their own photos.

## Features

- **Use the iOS app**: the timeline, the viewer and uploads live in the app. The web only signs in and registers passkeys.
- **Sign in with a passkey**: Touch ID or Face ID, no password.
- **Invite a person**: a one-time link registers a passkey for one account.
- **Browse a timeline**: a masonry wall in capture order, loaded page by page.
- **Search in one box**: dates (`4/15`, `2026 年 4 月`), towns (`京都`, `Kyoto`), countries (`日本`) and kinds (`自拍`, `截圖`, `影片`, `原況`, `全景`), combined.
- **Search by meaning**: other words find photos and video frames that show them (`海邊`, `京都拉麵`), and text inside photos comes first (screenshots, menus, tickets).
- **Name people**: faces of one person gather into a group; name it once and every photo of them answers to that name (`媽媽`, `媽媽 京都`).
- **Title and describe**: give a photo a title and a description; search finds them first.
- **Albums**: put photos in named albums; deleting an album keeps its photos.
- **Upload**: the app sends originals from Photos; they keep every byte.
- **Delete**: a photo moves to `<user>/.trash/<day>/`, out of the timeline.
- **Keep iPhone formats**: HEIC photos, HEVC videos and Live Photos play as they are.

## Quick start

```sh
bun install
bun run build
bun server/index.ts invite loki Loki
bun run start
```

Open the printed link and register a passkey, then sign in from the iOS app. Copy photos into `data/library/loki/`; a scan picks them up.

## Usage

1. Run `bun build/server.js invite <user id> <name>` on the server.
2. Send the printed link to that person. It works once, for 7 days.
3. Copy that person's originals into `/srv/roll/library/<user id>/` with rsync.
4. Wait for the next scan, every 15 minutes, or restart the service.

## Configuration

| Key | Sets | Default |
|-----|------|---------|
| `ROLL_ORIGIN` | the app origin, also the passkey RP ID | `http://localhost:8080` |
| `ROLL_DATA` | the folder for the database, previews and the library | `./data` |
| `ROLL_LIBRARY` | the originals, one folder per user | `<ROLL_DATA>/library` |
| `ROLL_DIST` | the built web app | `./dist` |
| `ROLL_PORT` | the listen port | `8080` |
| `ROLL_SCAN_MINUTES` | minutes between library scans | `15` |
| `ROLL_WORKERS` | previews made at once | `2` |
| `ROLL_GEONAMES` | GeoNames `cities1000.txt`, for town names | `<ROLL_DATA>/geo/cities1000.txt` |
| `ROLL_RESERVE_GB` | disk space an upload must leave free | `10` |
| `ROLL_EMBED_URL` | the zyx-tw/embed service, for search by meaning and text in photos | off |
| `ROLL_EMBED_TOKEN` | its bearer token | none |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | where OTLP/HTTP JSON logs go | off |

## How it works

```mermaid
flowchart LR
  P[Phone originals] -->|rsync| L[(library/user)]
  L --> S[scan: exiftool, vips, ffmpeg] --> D[(SQLite + WebP previews)]
  B[Browser] -->|roll.zyx.tw| C[Caddy] --> A[Bun server] --> D
```

A scan walks each user's folder. It reads capture time and GPS with exiftool, and makes a 2048 px and a 640 px WebP with vips. A video gives its first frame through ffmpeg. A photo and a video with the same name form a Live Photo. Every API lookup takes the photo id and the signed-in user together.

After the previews, each photo goes once to the embed service: a vector for the 2048 px preview and its text (OCR), or vectors for 3 frames of a video. EXIF marks selfies and screenshots. A search with free words ranks the photos its other words allow: text matches first, then photos whose meaning is 1.5 standard deviations above the mean.

## For AI agents

Facts for coding agents and LLM tools. The rules for changing the code are in [AGENTS.md](AGENTS.md).

- **Summary**: A private photo and video timeline for a few people, with passkey login and invite links.
- **Type**: service
- **Interfaces**: HTTP `https://roll.zyx.tw/api` (session cookie), CLI `invite <user id> [name]`
- **Install**: `bun install`, plus `exiftool`, `vips` with HEIF and `ffmpeg` on the host
- **Run**: `bun run start`
- **Verify**: `bun test server`
- **Config**: `ROLL_ORIGIN`, `ROLL_DATA`, `ROLL_LIBRARY`, `ROLL_DIST`, `ROLL_PORT`, `ROLL_SCAN_MINUTES`, `ROLL_WORKERS`, `ROLL_RESERVE_GB`, `ROLL_GEONAMES`, `ROLL_EMBED_URL`, `ROLL_EMBED_TOKEN`, `OTEL_EXPORTER_OTLP_ENDPOINT`, `OTEL_EXPORTER_OTLP_HEADERS`, `OTEL_SERVICE_NAME`
- **Secrets**: the OTLP header and `ROLL_EMBED_TOKEN` live in `/etc/roll/env` on the server.
- **Limits**: Search by meaning and people need the embed service. The API has search and people; the iOS app has no screen for them yet.

## Development

```sh
git clone https://github.com/zyx-tw/roll && cd roll
bun install
bun test server && bun run typecheck && bun run lint
```

A merge to `main` deploys itself: the pull request builds the bundle (`deploy/release.Dockerfile`), and land ships it to the roll CT, where carrel-deployd runs `deploy/carrel-start.sh`.

## License

[MIT](LICENSE)

## iOS app

`ios/` holds a SwiftUI app that uploads originals straight from Photos. Safari transcodes videos before a web upload; the app reads the original files through PhotoKit instead.

- Build and test in Xcode, or with `xcodebuild -project ios/Roll.xcodeproj -scheme Roll`.
- `ios/upload.sh` archives and uploads a build to TestFlight with the App Store Connect API key.
- Debug builds accept `-rollSession <token>` and `-rollUploadRecent <n>` to test in the simulator without a passkey or the picker.
