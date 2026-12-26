# Violet Theme for Forge Neo

An OLED black and violet theme for
[Stable Diffusion WebUI Forge Neo](https://github.com/Haoming02/sd-webui-forge-classic/tree/neo) (Gradio 4).
It rearranges the interface into a top bar, dockable side panels and tidy settings.

> [!NOTE]
> **This project is vibe coded.** The changes were written by an AI (Claude Code) and tested on one PC.
> Expect rough edges, and please report problems in the issues.

**Based on [Lobe Theme](https://github.com/lobehub/sd-webui-lobe-theme) by [LobeHub](https://github.com/lobehub)**,
version 3.5.4, commit [`8a5861a`](https://github.com/lobehub/sd-webui-lobe-theme/commit/8a5861a33258af0698532de1efe47ca5ffebf37d).
This is a modified version, see [Changes](#changes). It is an unofficial community project and is not affiliated with
or endorsed by LobeHub or the Forge Neo developers.

## Features

- True black background with a violet accent; both colors can be changed, and there is a light mode
- No animations, so tabs and menus change at once
- Quick settings and extra networks (Lora, embeddings, checkpoints) can be docked left, right, top or bottom
- Forge Neo's JSON Builder has its own tab at the top, with the full page width
- Prompt syntax highlighting (off by default)
- Tidy image info: prompt, negative prompt and parameters in separate blocks
- Share button that saves a screenshot of the image with its settings
- The theme loads no fonts, icons or scripts from other servers (Forge Neo itself loads one script from cdnjs.cloudflare.com)
- Interface in 11 languages; newer texts may be missing in some of them

## Installation

1. In Forge Neo, open **Extensions → Install from URL** and paste the address of this repository.
   Or clone the repository into the `extensions` folder.
2. If the original Lobe Theme is installed, disable it. Both use the same internal addresses and cannot run together.
3. Restart Forge Neo.

Node.js is not needed, the built theme is included.

After an update, restart Forge Neo and reload the page with `Ctrl+F5`.

## Usage

The buttons at the top right open [Civitai](https://civitai.red/), switch between dark and light, and open the theme settings.

| Tab in the theme settings | What it changes |
|---|---|
| Appearance | Language, colors, logo, warning before leaving the page |
| Layout | Prompt box, split view |
| Sidebar | Position, size and behavior of the quick settings and extra networks |
| Experimental | Tidy image info, prompt syntax highlighting (off by default) |

- **Apply and Restart Interface** saves the settings and reloads the page.
- The settings are stored in `lobe_theme_config.json` in the extension folder, in the same format as in Lobe Theme. The language is remembered per browser.
- **JSON Builder**: **Send to Prompt** fills the prompt of txt2img or img2img, whichever was open last, and takes you there.
  With the extra networks panel switched off, the builder stays between Forge Neo's own tabs.
- To see Forge Neo without the theme, add `?nolobe` to the address, for example `http://127.0.0.1:7860/?nolobe`.

## Tested with

Forge Neo (version of 2026-12-19, Gradio 4.40) on Windows 11, in a Chromium-based browser, on one PC.
Version 1.0.0 was checked in the interface without generating images. For 1.0.1, which only removes unused code,
the start and the main tabs were checked again. For 1.1.0, the JSON Builder tab (moving a box, sending to txt2img and img2img,
light mode, split view) and the menu on the model cards were checked.
For 1.2.0, the new card icons and the placeholder were checked in dark and light mode on a test page with the real styles,
not inside a running Forge Neo.
1.2.1 only removes unused code; it was built and type-checked, not run.
For 1.3.0, the image fields (loading an image, drawing, dark and light mode) were checked on a test page with Forge Neo's own
canvas code; the new place of the quick settings was not checked in a running Forge Neo.
For 1.3.1, every accent color was checked on the same test page, for 1.3.2 the neutral pattern of the image fields.
For 1.4.0, SD Character Finder 0.8.2 was checked in the sidebar on a read-only copy of a running Forge Neo page, where searching
does not work: picking characters, back and next, both prompt buttons, a wide sidebar, extra networks at the bottom, img2img,
light mode. The pictures and texts of a picked character and the artist cards were example content.

- Fresh start with default settings, together with other extensions such as ADetailer, Forge Couple and Tag Autocomplete
- Changing, saving and resetting the theme settings
- Quick settings on the left and at the top, extra networks on the right and at the bottom
- Dark and light mode, prompt highlighting, switching between the main tabs, `?nolobe`

Not tested: tidy image info and the share screenshot with a real image, the other languages except German,
phones, other browsers, Linux and macOS.

## Changes

Changes compared to Lobe Theme 3.5.4, all made in December 2026:

| Date | Change |
|---|---|
| 2026-12-12 | Ported to Forge Neo and Gradio 4: script loading, selectors, settings page, share button, prompt highlighting |
| 2026-12-12 | New look: OLED black, violet accent, no animations or blur |
| 2026-12-12 | Removed the prompt editor and the LobeHub links in the footer; full names in dropdowns and tabs; compact model cards |
| 2026-12-13 | Nothing is loaded from external servers; own logo; faster start; `?nolobe` switch |
| 2026-12-13 | Removed the cheat sheet link; the Civitai link points to civitai.red |
| 2026-12-19 | Panels can be docked at every edge; quick settings at the top always show everything; unused theme settings removed |
| 2026-12-19 | Theme settings are saved reliably; solid Interrupt button; LobeHub watermark removed from the settings |
| 2026-12-24 | Forge settings tab: long labels are no longer cut off, **Apply settings** stays visible |
| 2026-12-24 | Renamed to Violet Theme; unused code and LobeHub's release tooling removed; version tag links to the source code; **Revert to default** waits until the settings are saved |
| 2026-12-24 | Removed the code of Lobe Theme's prompt format button, which never appeared in Forge Neo |
| 2026-12-24 | JSON Builder moved from the sidebar to its own tab at the top |
| 2026-12-24 | Menu on model cards: same icons in the same places for every model |
| 2026-12-25 | Line icons instead of emojis on model cards, Scan / Updates and in the JSON Builder |
| 2026-12-25 | Dark placeholder for models without a preview image |
| 2026-12-25 | Removed the adaptation for the Civitai Helper extension |
| 2026-12-25 | Image fields (img2img, inpaint, gallery, PNG Info) are dark, their symbols use the accent color |
| 2026-12-25 | Quick settings docked at the top sit below the tab bar |
| 2026-12-25 | Removed the "SVG icons" setting, the line icons are always on; fixed doubled icons in the card menu |
| 2026-12-25 | Language names in the theme settings are no longer cut off |
| 2026-12-25 | The default violet is a color of its own in the accent color picker |
| 2026-12-25 | The pattern of the image fields no longer shows thin bright lines |
| 2026-12-26 | SD Character Finder fits into the extra networks sidebar: list first, then the picked character with a back button; side by side when the sidebar is wide |

## Build

Only needed if you change the code. Requires Node.js 18 or newer.

```bash
npm ci
npx tsc --noEmit
NODE_ENV=production npx vite build
```

This writes `javascript/main.js`. Commit it together with the source.
Keep the exact versions of `antd`, `antd-style`, `@lobehub/ui` and `lucide-*`; newer ones do not work with this code.

## Credits

- [LobeHub](https://github.com/lobehub) and the [contributors](https://github.com/lobehub/sd-webui-lobe-theme/graphs/contributors)
  of Lobe Theme, which most of this code comes from
- [Haoming02](https://github.com/Haoming02/sd-webui-forge-classic) for Forge Neo, and
  [lllyasviel](https://github.com/lllyasviel/stable-diffusion-webui-forge) and
  [AUTOMATIC1111](https://github.com/AUTOMATIC1111/stable-diffusion-webui) for the projects it is built on
- Projects credited by Lobe Theme: [Cozy-Nest](https://github.com/Nevysha/Cozy-Nest),
  [gradio-theme-gallery](https://huggingface.co/spaces/gradio/theme-gallery),
  [sd-web-ui-quickcss](https://github.com/Gerschel/sd-web-ui-quickcss) and
  [Dark-Themes-SD-WebUI-Automatic1111](https://github.com/Nacurutu/Dark-Themes-SD-WebUI-Automatic1111)

## License

[GNU AGPL v3.0](LICENSE), the same license as Lobe Theme.

- Copyright © 2023 [LobeHub](https://github.com/lobehub) and contributors (Lobe Theme)
- Copyright © 2026 [void95](https://github.com/void95) (changes)

The built file `javascript/main.js` contains open source packages under the MIT, ISC and BSD licenses.
Their notices are in [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt).
