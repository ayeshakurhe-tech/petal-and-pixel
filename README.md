# Petal & Pixel — personalized website package

This is a static HTML, CSS and JavaScript website prepared for your brand. It does not require a paid theme, build tool, API or hosting subscription.

## Your details already added
- Gumroad store: https://ayeshakraft6.gumroad.com/
- Pinterest: https://in.pinterest.com/ayeshakurhe/
- Contact: ayeshakurhe@gmail.com

## Project files
- `index.html` — homepage
- `beauty.html`, `fashion.html`, `home-decor.html`, `lifestyle.html` — category pages
- `the-edit.html` — product discovery page
- `digital-shop.html` — links to your Gumroad store
- `about.html`, `contact.html`, `affiliate-disclosure.html`, `privacy-policy.html` — information pages
- `article.html` — article template opened with a `?slug=` query
- `search.html` — browser-based search
- `js/data.js` — brand details, products and article content
- `js/app.js` — page rendering and interactions
- `css/style.css` — visual styling
- `images/` — add your own licensed images here

## Important before promoting the site
1. Product cards currently marked **Preview** are examples only. They are not real listings, do not have prices and do not contain affiliate links. Replace them with real products, accurate prices, licensed images and affiliate URLs from programs that have approved you.
2. The digital collection buttons currently lead to your Gumroad storefront. For individual Gumroad products, replace each item URL in the `DIGITAL` list in `js/data.js` with its exact product URL when you have those links.
3. The six starter articles contain original introductory copy, but should be reviewed, expanded and accompanied by relevant images before you promote them as finished editorial content.
4. The `images/` folder is empty. Add photos you own or are licensed to use, then set the matching `image` field in `js/data.js` to a relative path such as `images/bedroom-editorial.jpg`. Empty image fields display designed neutral placeholders rather than broken images.
5. The newsletter form is intentionally disabled. Do not collect email addresses until you connect a real service and update your privacy information.
6. Review the privacy and affiliate disclosure pages for the laws and program rules that apply where you operate. This package is not legal advice.

## Editing products and affiliate links
Open `js/data.js`. In `PRODUCTS`, replace preview entries with products you genuinely recommend. Set a real `url`, correct `price`, description and image path. Only use affiliate links issued by a program you have joined and been approved for. The site marks linked non-Gumroad recommendations as affiliate links.

## Editing digital products
The `DIGITAL` collection currently links to your Gumroad storefront. Update each item's `url`, `price` and `image` with its individual Gumroad product details as you publish products.

## Preview locally
Extract the ZIP, open the `petal-and-pixel` folder and open `index.html` in a browser. JavaScript must be enabled.

## Publish free with GitHub Pages
1. Sign in at https://github.com/ and create a **public** repository named `petal-and-pixel`.
2. Open the repository and choose **Add file → Upload files**.
3. Upload the contents of this `petal-and-pixel` folder, keeping the `css`, `js` and `images` folders in place. Upload the files and folders themselves, not the ZIP archive.
4. Commit the upload.
5. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select branch `main` and folder `/ (root)`, then save.
6. GitHub Pages will publish the site at an address similar to `https://YOUR-GITHUB-USERNAME.github.io/petal-and-pixel/`.

To make changes later, edit the relevant file in GitHub and commit the update. GitHub Pages republishes the site.

## Current limitations
This is a static site: it has no content-management dashboard, server-side search, checkout, customer accounts or working newsletter backend. Gumroad handles digital product checkout.
