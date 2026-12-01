# HTML Study Hub

## Deploy (only index.html is needed)
The whole website is one file: `index.html`. Upload it to any static host:
- **Netlify**: drag the `deploy` folder onto app.netlify.com/drop
- **GitHub Pages**: push `index.html` to a repo → Settings → Pages → deploy from branch
- **Vercel**: `vercel` in this folder
- **Any web hosting / cPanel**: upload `index.html` to `public_html`

It needs internet only for Google Fonts. Progress, theme and compiler code are saved in each visitor's browser (localStorage).

## Source (optional, for editing)
`source/` holds the parts the page is built from:
- `site.html` – page shell + all CSS
- `app3.js` – site logic (sidebar, pages, compiler); `editor.js` – smart editor; `app.js`/`app2.js` – diagrams, final project, references
- `md.json` – your notes; `d1–d7.js` – extra notes, examples, exam questions
- `build.py` – rebuilds the page. Edit `build.py` paths (`/home/claude/html-notes`) to your folder, then run `python3 build.py`; it writes `site5.html` → rename to `index.html`.
