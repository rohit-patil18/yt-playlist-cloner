# YouTube Playlist Cloner

A Chrome extension that copies all videos from the playlist you're viewing into another playlist of your choice—by name.

## What it does

- Runs on the **currently open YouTube playlist** tab
- Scrolls the page to load every video in the list
- For each video: opens the action menu → **Save to playlist** → selects your target playlist by name
- Lets you clone one playlist into another without doing it manually

## Requirements

- **Chrome** (or a Chromium-based browser that supports Manifest V3)
- You must be on a **YouTube playlist page** (e.g. `youtube.com/playlist?list=...`)
- The **target playlist** (the one you’re copying *into*) must already exist in your account and its name must match what you type exactly (case and spacing are normalized)

## Installation

1. Download or clone this folder.
2. Open Chrome and go to **chrome://extensions/**.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked**.
5. Select the `yt-playlist-cloner` folder.
6. The extension icon should appear in the toolbar.

## How to use

1. Open **YouTube** and go to the **source playlist** (the one you want to copy *from*).
2. Click the **YouTube Playlist Cloner** extension icon.
3. In the popup, enter the **exact name** of your **target playlist** (the one you want to copy *into*).
4. Click **Start Cloning**.
5. Keep the playlist tab open. Progress and logs appear in the **browser console** (F12 → Console). Do not close the tab until the script finishes.
6. When it’s done, you’ll see an alert: **Playlist Cloning Complete!**

## Tips

- **Playlist name**: The target playlist name is matched in a normalized way (lowercase, single spaces). Typing `My Videos` will match a playlist named `my videos`.
- **Console**: Open DevTools (F12) and check the Console tab to see which video is being processed and any warnings or errors.
- **Speed**: The script adds short delays so YouTube’s UI can respond. Don’t switch tabs or interact with the page while it runs.
- **Large playlists**: Cloning many videos can take a while. Leave the tab in the foreground and avoid refreshing.

## Permissions

- **activeTab**: Access to the current tab (the YouTube playlist page).
- **scripting**: Injects the cloner script into that tab to run the automation.

## Files

| File          | Purpose                                                |
|---------------|--------------------------------------------------------|
| `manifest.json` | Extension config (Manifest V3), name, version, permissions |
| `popup.html`  | Popup UI (playlist name input + Start button)          |
| `popup.js`    | Handles the button click and injects `cloner.js`       |
| `cloner.js`   | Script that runs on the page and performs the cloning  |

## Version

3.0

## Disclaimer

This extension automates actions on YouTube’s website. Use it only in line with YouTube’s Terms of Service and only on playlists you own or have permission to modify. The author is not responsible for how you use the extension.
