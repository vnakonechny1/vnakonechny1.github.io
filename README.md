# Vadym Nakonechnyi — Resume (local web project)

A clean, modern, single-page HTML/CSS resume. Works fully offline and is optimized for export to PDF.

## Files

| File | Purpose |
|------|---------|
| `index.html` | The resume page (open this). |
| `style.css` | All styling, including A4 print/PDF styles. |
| `script.js` | Small enhancements: scroll-reveal + the "Save PDF" button. |
| `resume_content.md` | The same content in plain Markdown (easy to copy/paste). |
| `resume.pdf` | Pre-generated PDF (if it was created automatically). |
| `README.md` | This file. |

## How to open

Double-click **`index.html`** — it opens in your default browser. No server or internet needed.

## How to save a PDF

**Option A — built-in button**
1. Open `index.html`.
2. Click the **"↓ Save PDF"** button (bottom-right).
3. In the print dialog choose **"Save as PDF"** → Save.

**Option B — keyboard**
1. Open `index.html`.
2. Press **Ctrl + P**.
3. Destination: **Save as PDF**. Layout: **Portrait**. Margins: **Default**.
4. Enable **"Background graphics"** so the accent colors are kept.
5. Save.

The page uses A4 print styles, hides the button and animations on print, and avoids breaking cards/jobs across pages.

## Editing

- Text: edit `index.html` (or `resume_content.md` for a plain copy).
- Colors: change the `--accent` variable at the top of `style.css` (one line changes the whole theme).
- Add your real LinkedIn / GitHub / portfolio URLs in the header of `index.html` (currently placeholders).

## Notes on the data

The content is built from two sources only — your LinkedIn profile and a personal context document — plus the
real projects found in your local code (VoiceGen, SOFTILNYA, Plans Manager, TextVoice CLI). No fake companies, dates,
metrics or achievements were added.
