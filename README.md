# Yap How Chien — Portfolio

A personal portfolio site (static, no build step) — ready to deploy on **GitHub Pages**.

```
index.html   → page structure & content
styles.css   → "Data Observatory" dark theme
script.js    → scroll reveals, progress bar, glow, counters
```

## Preview locally

Just open `index.html` in a browser, or run a tiny server:

```bash
cd mygithub
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

### Option A — User site (recommended): `chien-bot.github.io`

1. Create a new GitHub repo named **exactly** `chien-bot.github.io`
   (this must match your GitHub username `chien-bot`).
2. Push these files to it:

   ```bash
   cd mygithub
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/chien-bot/chien-bot.github.io.git
   git push -u origin main
   ```

3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   pick `main` / `(root)`, Save.
4. Wait ~1 min. Your site is live at **https://chien-bot.github.io**

### Option B — Project site: `chien-bot.github.io/portfolio`

Same steps, but name the repo anything (e.g. `portfolio`). The URL becomes
`https://chien-bot.github.io/portfolio/`.

## What to fill in later

| Where | What |
|-------|------|
| `index.html` → `#about` | Your real "About me" paragraph (replace the placeholder note) |
| `index.html` → `#projects` | Swap the 3 empty cards for real projects (title, stack, links) |
| `index.html` → `#contact` | Update the **GitHub** and **LinkedIn** URLs |
| `<title>` & OG meta | Already set — tweak if you like |

GitHub username `chien-bot` is already wired in. Contact section currently shows Email + GitHub.

## Notes

- Fonts load from Google Fonts (Fraunces, Hanken Grotesk, JetBrains Mono).
- Fully responsive; respects `prefers-reduced-motion`.
- No framework, no build — edit the HTML/CSS directly.
