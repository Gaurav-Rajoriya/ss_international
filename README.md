# SS International Handicraft Enterprises — B2B website
Plain HTML/CSS/JS, JSON-driven. Six pages: index, about, products, product (`product.html?id=slug`), process, contact.
## Run locally
`python3 -m http.server 8000` in this folder, open http://localhost:8000 (fetch() needs a server; file:// will not work).
## Set the enquiry email (required)
Edit `data/company.json` → `"email"`. Until set, forms show an error and never a fake success. After deploying, submit one enquiry and click FormSubmit's activation email. Also set `siteUrl` (used for canonical URLs/sitemap) and optionally `whatsapp` (digits only) and `address`.
## Add a product
Add an object to `data/products.json` (id, slug, name, category, shortDescription, description, images[], specifications{}, features[]). Put images in `assets/images/products/`. Leave out specs you cannot verify.
## Add a category
Add `{id,name,cover}` to `data/categories.json`, then use that id as `category` on products.
## Footer / copyright / badge
Footer is built in `js/main.js`; copyright line and member-badge URL live in `data/company.json`.
## SEO
Page titles/descriptions are set in each HTML head (regenerate or edit by hand). Product pages set metadata with JavaScript only; for fully crawlable product URLs, prerender or generate static pages at deploy time.
