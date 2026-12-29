# kisoko.de — Official Website

Official website for **Kisoko** (`https://kisoko.de`), founded by **Ernest Michael Makungu**.

## Deploy on GitHub Pages
1. Upload all files in this folder to the root of your GitHub repository (e.g., `kisoko-website`).
2. Go to **Settings -> Pages -> Build and deployment -> Source: Deploy from a branch (`main` / `/root`)**.
3. Under **Custom domain**, enter `kisoko.de` (already set in `CNAME`) and enable **Enforce HTTPS**.
4. Point your `kisoko.de` DNS records (A records) to GitHub Pages IPs:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
   And add a `CNAME` record for `www` pointing to `<your-github-username>.github.io`.

## Updating Store Links & Founder Photo
- **App Store / Google Play URLs:** Paste your live URLs into `STORE_LINKS` inside `index.html`.
- **Optional Founder Photo:** Upload a square portrait photo to `assets/founder.jpg` — the Founder card will display it automatically.
