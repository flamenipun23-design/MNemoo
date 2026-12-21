# Mnemo

**Notes that stay with you.**

Mnemo is a private, offline-first notes workspace in the spirit of Notion. Pages, folders and databases live in your browser (IndexedDB), nothing is uploaded, and there are no accounts. A new **one-tap PDF export** turns any note, or a whole folder, into a PDF with your pictures, math, tables and colors intact.


## Features

- **Block editor** built on [BlockNote](https://www.blocknotejs.org/): headings, lists, checklists, toggles, quotes, callouts, tables, code with syntax colors, LaTeX math, images and file attachments.
- **Workspace**: folders, nested pages, page links with backlinks, databases, templates, favorites, pinning, archive, trash and page history.
- **Private and offline**: data stays on your device and the app keeps working without a connection.
- **Import and export**: Markdown, HTML, CSV, ZIP with files, full JSON backup and restore.
- **Find and outline** inside any page, light and dark themes.
- **PDF export** (new, see below).

## Export to PDF

Open any page and press **PDF** (also under **Copy & export** and in the page menu). Pick a folder to export all of its pages as one PDF.

| Option | What it does |
| --- | --- |
| Paper size | A4 or US Letter |
| Quality | Standard (smaller file) or High (sharper print) |
| Include sub-pages | Each sub-page starts on a new page with its own bookmark |
| Cover image and icon | Draws the page cover, icon and title |
| Footer with page numbers | Optional custom footer text, otherwise the page name |
| Make text searchable | Adds an invisible text layer for search and highlighting |

What you get in the file:

- Your note exactly as it looks in the editor, always on a light page, with images included.
- Toggles are opened so nothing stays hidden.
- Pages break between blocks (or between lines inside very long ones), so text lines and images are not cut in half. Headings are kept with the paragraph that follows.
- Bookmarks built from your folders, pages and headings, so long notes are easy to navigate.
- Working links: web links open in the browser, links between exported pages jump to the page.
- Works offline. The PDF is built on your device and nothing is sent anywhere.
- Bangla and other scripts render correctly, because the browser itself draws the text (your device needs a font for the script).
- Download, or share straight from the dialog on phones that support it.

### Good to know

- Each page is stored as a high-resolution picture, so file size grows with the number of pages and images. Use **Standard** quality for smaller files.
- Search and highlighting work for Latin letters and digits. Text in other scripts (for example Bangla) and Greek letters look right but are not searchable.
- Databases are skipped when exporting a folder.
- Speed depends on the device. The dialog shows progress and has a **Cancel** button.
- Tested in headless Chromium. Please report anything odd you see on Safari, Firefox or phones.

### How it works

`src/app/pdf.tsx` draws each note with the same read-only editor, finds safe places to break pages, captures every page with [html2canvas-pro](https://github.com/yorickshan/html2canvas-pro) and assembles the file with [jsPDF](https://github.com/parallax/jsPDF). The libraries are loaded only when you export. `src/app/pdfPlan.ts` decides which pages are included and `src/app/PdfDialog.tsx` is the dialog.

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Checks:

```bash
npm run typecheck
npm run lint
```

Mnemo needs no database. `DATABASE_URL` (see `.env.example`) is only read by the optional `/api/health` route.

## Project layout

```
src/app/
  Workspace.tsx     main interface: sidebar, pages, menus, dialogs
  Editor.tsx        block editor and copy helpers
  pdf.tsx           PDF engine
  pdfPlan.ts        which pages go into a PDF, plus options
  PdfDialog.tsx     export dialog
  storage.ts        IndexedDB persistence
  transfer.ts       ZIP, Markdown and backup import and export
  brand.ts          app name and contact details
public/offline.js   service worker for offline use
```

## Renaming the app

The name lives in one file, `src/app/brand.ts`. Change `APP_NAME` and the title, sidebar, backup file names and PDF metadata follow.

The internal storage keys (`folio-local`, `folio-1`, `folio-export`, `folio-file:`) are deliberately unchanged, so existing workspaces and old backups keep opening. Please leave them as they are.

## Notes

- The default cover images (`/0.jpg`, `/1.jpg`, `/2.jpg`, `/3.jpg`, `/lake.jpg`) are referenced by the app but are not part of this repository. Add them to `public/`, or the browser will log 404 errors for them.
- `@sparticuz/chromium` and `playwright` come from the starter template and are not used by the app.

## Contact

Made by **Mashrur Nipun**. Questions, ideas and bug reports are welcome.

- Email: [masrurnipun23@gmail.com](mailto:masrurnipun23@gmail.com)
- Facebook: [facebook.com/profile.php?id=61593672311930](https://www.facebook.com/profile.php?id=61593672311930)

## License

[MIT](LICENSE)


## Build an Android APK

This repository is a Next.js app, not a ready-made Android project. The Android
wrapper is created by Capacitor, and the web app is exported as static files to
`out/` for the WebView.

Requirements: Node.js 22, Java 21, and Android SDK (for local builds).

```bash
npm install
npm run build
npx cap add android       # only the first time
npx cap sync android
cd android
./gradlew assembleDebug
```

The debug APK is created at
`android/app/build/outputs/apk/debug/app-debug.apk`.

You can also push the repository to GitHub and run the **Build Android APK**
workflow from the Actions tab. Download the `mnemo-debug-apk` artifact after
the workflow succeeds.

The app is offline-first and stores notes in browser IndexedDB. The server-only
Next API routes were removed from the mobile build because static Capacitor
assets cannot run Next.js route handlers.
