# OpSci Web (`opsci.io`)

Official static website for **Opscientia Labs Inc. (OpSci)**, a U.S. 501(c)(3) open-science nonprofit (EIN `87-3591887`).

## Architecture
Zero-dependency static site in `public/` (`index.html`, `styles.css`, `privacy.html`, `llms.txt`, `robots.txt`, `sitemap.xml`, `opsci-official.svg`) harmonized with `glimmer.science`.

## Hosting (Zero-Burn, Provider-Agnostic)
Because `public/` requires **no build step and no Node runtime**, it deploys identically to:
- **Cloudflare Pages** *(recommended — free unlimited bandwidth + eligible for Cloudflare Project Galileo nonprofit enterprise tier; set output directory to `public`)*
- **Netlify** *(configured via `netlify.toml`)*
- **Vercel** *(configured via `vercel.json`)*
- **GitHub Pages**

## Local Preview
```bash
python3 -m http.server 8080 --directory public
```
