# Berlin Media

Share the good news. Tell a better story.

A lightweight, static storytelling site for collecting and exploring stepping-stone stories of hope across Berlin. In the repository, stories are organized under Berlin's 12 administrative Bezirke and tagged to their Ortsteile (local quarters); visitors explore by neighborhood. The illustrated map, story filters, featured story, and submission dialog run in the browser without a build step.

## Open the site

Open `index.html` in a browser for the overview and interactive map. The navigation leads to dedicated Map, Stories, and About Us pages. How It Started brings together the opening testimony and ongoing journal entries, with related entries linked from map points. To test browser storage across pages locally, run `python3 -m http.server 8000` from the repository and visit `http://localhost:8000`. The site uses plain HTML, CSS, and JavaScript; the typefaces load from Google Fonts, with local system fallbacks.

## Page directories

- `index.html` is the homepage.
- `map/index.html` is the Map tab.
- `stories/index.html` is the Stories tab, alongside the story data.
- `about/index.html` is the About Us tab.
- `about/how-it-started/index.html` is the How It Started subpage. Its testimony and journal entries are in `entries.js` in the same folder.

Put a new subpage in a directory under its tab and give it its own `index.html`.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` assembles the static files and deploys them to GitHub Pages whenever changes are pushed to `main` (or when manually started from the Actions tab). For the first deployment:

1. Push the repository to GitHub.
2. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Open **Actions** and confirm **Deploy Berlin Media to GitHub Pages** completes successfully.

The published site URL for this repository is <https://ywp-sein.github.io/berlin_media/>. Later pushes to `main` publish automatically. Since this is a static site, submitted stories are still local to each visitor's browser; Pages does not provide shared story submissions.

## Story storage

Stories submitted through the form are saved in the current browser's `localStorage`. This is a front-end prototype, not a shared publishing system: submissions are not sent to a server and are not visible to other visitors. Add a backend or hosted content service before using this for public submissions. The bundled stories are example-only placeholders for display and testing, not real community testimonies.

## Story organization

The story library is under `stories/`, with one folder per Bezirk and a `stories.js` data file inside each folder. Each entry records both its `bezirk` and `ortsteil`. The complete location taxonomy is maintained in `stories/berlin-locations.js`. See `stories/README.md` for the story object shape and editing guidance.

## Writing the testimony and journal

Edit [about/how-it-started/entries.js](about/how-it-started/entries.js) to update the public journal. Add your opening testimony as an array of paragraphs under `testimony.en` or `testimony.de`. Start with what prompted you to begin Berlin Media, then share a moment that helped you recognize God's leading and the first step you took.

Add each reflection to `entries` in this shape:

```js
{
  id: 'my-first-reflection',
  date: '2026-12-11',
  storyId: 'published-story-id',
  en: {
    title: 'Your entry title',
    paragraphs: ['Your first paragraph.', 'Your next paragraph.']
  }
}
```

Use a unique URL-friendly `id` and an ISO date (`YYYY-MM-DD`). Each entry needs at least one language. Add a `de` block in the same shape when you have a translation. The journal reads from earliest to latest. For a reflection tied to a map point, set `storyId` to the ID in the corresponding borough's story file. Reuse that ID for subsequent reflections on the same point. Omit `storyId` for general updates. Content becomes public through the existing GitHub Pages deployment.
