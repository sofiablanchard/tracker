# Tracker

A small, private habit tracker that runs entirely in the browser. It is one static
page with no dependencies, no build step and no server.

- Three habit types: checkbox, number (with a daily target) and scale (an ordered list of options).
- Today view for logging, a History grid, and Settings for managing habits.
- Data is stored only in the browser's `localStorage` on the device. The page makes no
  network requests (enforced with a Content-Security-Policy of `connect-src 'none'`).
- Export: copy as tab-separated text for spreadsheets, download CSV, download a JSON
  backup, restore from a backup.
- Works offline once loaded, and can be added to a phone's home screen.

## Use

Serve the folder with any static host (for example GitHub Pages) and open it.
Habits are created inside the app; it starts empty.

Add it to your home screen before logging anything:

- **iPhone / iPad:** open the page in Safari, tap Share, choose **Add to Home Screen**, then **Add**.
- **Android:** open the page in Chrome, open the ⋮ menu, choose **Add to Home screen** or **Install app**.

Then always open it from the home screen icon. The installed app keeps its own
storage, separate from the browser tab.

Data is stored only on the device. Deleting the app from the home screen, or
clearing the browser's website data, erases it permanently. Download a backup
regularly from Settings, and always before moving the app to a different address.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app: markup, styles and script |
| `sw.js` | Service worker for offline use |
| `manifest.webmanifest` | Name, colours and icon for installing |
| `icon.png` | App icon |

## Licence

MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy of this
software and associated documentation files (the "Software"), to deal in the Software
without restriction, including without limitation the rights to use, copy, modify,
merge, publish, distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to the following
conditions:

The above copyright notice and this permission notice shall be included in all copies
or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF
CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE
OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
