# Taruna Sharma — Developer Portfolio

A responsive React portfolio built with Vite, Tailwind CSS, Framer Motion and Lucide icons.

## 1. Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm
- Git

Check your versions:
```bash
node -v
npm -v
```

## 2. Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## 3. Personalise before publishing
Search in `src/App.jsx` and replace:
- `your.email@example.com` with your professional email
- LinkedIn placeholder URL with your actual profile
- Experience end date and responsibilities with accurate details
- Project placeholder cards with your chosen projects and links
- Review all skill names and claims to ensure they reflect your current level

You can add a CV at `public/Taruna-Sharma-CV.pdf` and add a button linking to `/Taruna-Sharma-CV.pdf`.

## 4. Create your GitHub repository
Create a new **public** repository named `taruna-portfolio` in your GitHub account:
https://github.com/new

If you choose another repository name, update `base` in `vite.config.js`:
```js
base: '/YOUR-REPOSITORY-NAME/',
```

For a GitHub user site repository named `YOUR-USERNAME.github.io`, use:
```js
base: '/',
```

## 5. Push your code
```bash
git init
git add .
git commit -m "Create developer portfolio"
git branch -M main
git remote add origin https://github.com/tarunasharma03/taruna-portfolio.git
git push -u origin main
```

If Git says a remote already exists, use:
```bash
git remote set-url origin https://github.com/tarunasharma03/taruna-portfolio.git
```

## 6. Deploy to GitHub Pages
```bash
npm run deploy
```
This builds the site and publishes the `dist` folder to a `gh-pages` branch.

Then open your repository on GitHub:
- Settings → Pages
- Under Build and deployment, choose **Deploy from a branch**
- Select branch `gh-pages` and folder `/ (root)`
- Save

Your site should be available at:
`https://tarunasharma03.github.io/taruna-portfolio/`

It can take a few minutes for the first deployment.

## Updating the site
Edit files in `src/`, test with `npm run dev`, then run:
```bash
npm run deploy
```

## Notes
- Do not commit `node_modules/` or secrets.
- This starter intentionally uses editable placeholder project cards; replace them with projects you have personally selected.
