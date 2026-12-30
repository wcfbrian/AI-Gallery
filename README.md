# Project Gallery

A static, responsive GitHub project gallery inspired by the README-style
AI Project Gallery.

## Preview locally

From the repository root, run:

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Customize the gallery

Edit the project entries in `projects.js`. Each entry supports:

- `name`: Project title
- `description`: One-line summary
- `domain`: Category shown in the domain column
- `detail`: Short subtitle for the domain
- `technologies`: Array of technology tags
- `repository`: GitHub repository URL
- `live`: Optional live-demo or package URL
- `endToEnd`: Whether to show a completed end-to-end indicator

Update the title and profile links in `index.html`.

## Publish with GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings > Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the branch containing the site and set the folder to **/(root)**.
5. Save. Your gallery will be available at the Pages URL shown on the settings page.
