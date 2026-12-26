# Andrew Chen’s engineering portfolio

The site runs directly from [GitHub Pages](https://andrewchen-builds.github.io/) on the `main` branch. Open `index.html` locally to preview edits. No build step is needed.

## Editing the site

- Edit the introduction, About page, project content, and collection order in [projects.js](projects.js). Each project has one entry, even when it appears in several collections. All Projects follows the order of the main project list.
- Each project needs a stable `id`, a title, visible skill `label`, a short hover summary, a cover, and sections. Add its ID to each applicable collection. The Classes collection remains accessible by direct link.
- Store public media in [assets](assets/). Photos use `[filename, caption, width, height]` with dimensions in pixels. Gallery thumbnails use a separate 4:3 crop in `assets/covers`. Videos use an MP4, a poster, a descriptive title, and intrinsic width and height.
- Section fields include `title`, `subtitle`, `byline`, `text`, `facts`, `photos`, `link`, and `video`. Set `alongside` on a section with a single photo to pair the photo with the text on wide screens. Long stories get a table of contents. Use `short` to customize its labels.
- [layout.js](layout.js) builds the editable rows. [site.js](site.js) renders them and handles navigation, filtering, and the image viewer. [style.css](style.css) controls type, spacing, and responsive layouts. [mechanisms.js](mechanisms.js) draws the interactive header illustrations.
- The title-only project is listed under `upcoming`. When its write-up is ready, add a complete project, update the matching directory redirect, and remove the upcoming entry. Keep drafts and source notes outside this public repository.

## Links and checks

Share a project using `/#project/2007`, or a collection using `/#robotics`. The small HTML files in the named subdirectories forward the original public portfolio paths on this domain to the corresponding views.

Before publishing, check the homepage, each collection, the About page, and the photo viewer on desktop and phone. Confirm the MP4s play, check off-site links, and review the staged files for private material. Pushing to `main` updates the live site.
