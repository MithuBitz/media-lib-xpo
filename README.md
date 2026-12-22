<div align="center">

# 📸 Media Library Explorer

**A cross-platform photo gallery built with Expo and `expo-media-library`.**
It reads the device's photos and albums and shows them in a fast, paginated grid.

![Expo SDK](https://img.shields.io/badge/Expo_SDK-55-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.83-61DAFB?logo=react&logoColor=black)
![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-package_manager-F9F1E1?logo=bun&logoColor=black)

</div>

---

## ✨ Features

- **Media library access**: asks for photo permissions on iOS and Android through `expo-media-library`.
- **Gallery grid**: a 3-column grid of photos, newest first, drawn with `expo-image`.
- **Album browser**: a row of album chips at the top (smart albums included) to filter photos by album.
- **Pagination**: loads photos in pages using cursors (`endCursor` / `hasNextPage`).
- **Infinite scroll**: the next page loads by itself as you near the bottom of the list.
- **Light and dark themes** and file-based navigation with **Expo Router**.

---

## 🌿 Branches

Each branch is one stage of the project, so you can check one out to see that step on its own.

| Branch | Status | What it contains |
| --- | --- | --- |
| [`main`](https://github.com/MithuBitz/media-lib-xpo/tree/main) | Stable | Basic media library access, a gallery grid and an **album browser**. The first 12 photos of the selected album are shown. |
| [`paginated`](https://github.com/MithuBitz/media-lib-xpo/tree/paginated) | In progress | Builds on `main` and adds **cursor-based pagination**: first with a *Load more* button, then with **infinite scroll** (30 photos per page). |

### Commit history

```text
paginated ─┬─ 6142f39  infinite scroll added
           └─ 3dc5c8e  pagination added with button
main ──────┬─ 26aad8e  implement album image
           ├─ 467c9f9  show images in a grid like gallery
           ├─ 835563a  implement media library basic
           └─ 009eed0  initial commit
```

<details>
<summary><b>How the infinite scroll works</b></summary>

`src/app/index.tsx` on the `paginated` branch calls `MediaLibrary.getAssetsAsync({ first: 30, after: endCursor })`
from the `FlatList`'s `onEndReached` handler. The cursor and the "is loading" flag are kept in `useRef`, not in state.
`onEndReached` can fire twice before React re-renders, and a ref stops the same page from loading twice.

</details>

---

## 🛠 Tech Stack

| Area | Library |
| --- | --- |
| Framework | [Expo SDK 55](https://docs.expo.dev/versions/v55.0.0/), React Native 0.83, React 19 |
| Navigation | [Expo Router](https://docs.expo.dev/router/introduction/) (file-based, typed routes) |
| Media | [`expo-media-library`](https://docs.expo.dev/versions/v55.0.0/sdk/media-library/), [`expo-image`](https://docs.expo.dev/versions/v55.0.0/sdk/image/) |
| Animation | `react-native-reanimated`, `react-native-worklets` |
| Tooling | TypeScript, ESLint (`eslint-config-expo`), React Compiler, Bun |
| Build | [EAS Build](https://docs.expo.dev/build/introduction/) with a development client |

---

## 📁 Project Structure

```text
media-lib-xpo/
├── src/
│   ├── app/                 # Routes (Expo Router)
│   │   ├── _layout.tsx      # Root layout: theme provider + tabs
│   │   ├── index.tsx        # Gallery screen (album browser / paginated grid)
│   │   └── explore.tsx      # Explore tab
│   ├── components/          # Shared UI (themed text/view, tabs, collapsible…)
│   ├── constants/           # Theme colors, fonts, spacing
│   └── hooks/               # useColorScheme, useTheme
├── assets/                  # Icons, splash and images
├── app.json                 # Expo config, permissions and plugins
└── eas.json                 # EAS build profiles
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) LTS and [Bun](https://bun.sh/)
- An Android or iOS device or emulator
- An [Expo account](https://expo.dev/signup) if you want to build with EAS

> [!IMPORTANT]
> The app uses `expo-media-library` with granular permissions and `expo-dev-client`, so it needs a
> **development build**. It will not run fully in Expo Go.

### 1. Clone and install

```bash
git clone https://github.com/MithuBitz/media-lib-xpo.git
cd media-lib-xpo
git checkout paginated   # or stay on main
bun install
```

### 2. Make a development build

Build locally:

```bash
bunx expo run:android    # or: bunx expo run:ios
```

Or build in the cloud with EAS:

```bash
bunx eas-cli build --profile development --platform android
```

### 3. Start the dev server

```bash
bun run start
```

Open the app on your device, then allow photo access when asked.

---

## 📜 Scripts

| Command | Description |
| --- | --- |
| `bun run start` | Start the Expo dev server |
| `bun run android` | Start and open on Android |
| `bun run ios` | Start and open on iOS |
| `bun run web` | Start the web version (the media library is not supported on web) |
| `bun run lint` | Run ESLint |
| `bunx tsc --noEmit` | Type-check the project |

---

## 🔐 Permissions

Set in [`app.json`](app.json) through the `expo-media-library` config plugin:

- **iOS**: photo library read and save access (`photosPermission`, `savePhotosPermission`).
- **Android**: `READ_MEDIA_IMAGES`, `READ_MEDIA_VIDEO`, `READ_MEDIA_AUDIO`, `READ_MEDIA_VISUAL_USER_SELECTED`,
  `ACCESS_MEDIA_LOCATION`, and the older `READ/WRITE_EXTERNAL_STORAGE` for earlier Android versions.

---

## 🗺 Roadmap

- [x] Media library access and a gallery grid
- [x] Album browser
- [x] Pagination with a *Load more* button
- [x] Infinite scroll
- [ ] Album filter together with infinite scroll
- [ ] Full-screen photo viewer
- [ ] Video support

---

<div align="center">

Built by [MithuBitz](https://github.com/MithuBitz) with [Expo](https://expo.dev)

</div>
