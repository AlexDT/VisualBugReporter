# VisualBugReporter

A point-and-click bug annotation tool delivered as a browser bookmarklet.

## What it does

Clicking the bookmarklet activates Bug Mode on any page. You can then click any element to annotate it with a description. The tool generates a structured report (with CSS selectors, element text, and your notes) that you can copy and paste directly into an AI assistant like Claude to get targeted code fixes.

## Project structure

- `src/bookmarklet.js` — single source of truth for the bookmarklet code (exported as `BOOKMARKLET_CODE`)
- `src/BugReporterGuide.jsx` — React guide app with install instructions, changelog, and a sample report
- `public/bookmarklet.js` — standalone raw JS file (no `javascript:` prefix) for pasting into the browser DevTools console

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Using the bookmarklet

1. Open the guide app and click **Copy Code** on the Install tab.
2. Create a new bookmark in your browser and paste the code as the URL.
3. Navigate to any page and click the bookmark to activate Bug Mode.
4. Click elements to annotate them, then click **Copy Report** to copy the structured report.
