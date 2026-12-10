# Beads With Love Palnadu

A lightweight, responsive storefront for Beads With Love Palnadu. It uses plain HTML, CSS and JavaScript, so there is no build step, paid hosting requirement or backend needed for the initial WhatsApp-order workflow.

## Included

- Responsive storefront and brand styling
- Product catalogue and category filters
- Search and price sorting
- Shopping bag with quantity controls
- WhatsApp checkout configured for **+91 9032302088**
- Custom jewellery request form
- Preferred payment method field (UPI, COD or payment link)
- Netlify-ready static project

## Run locally

1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. For a local server, open a terminal in this folder and run `python -m http.server 8000`, then visit `http://localhost:8000`.

## Deploy free on Netlify

1. Create/sign in to an account at https://app.netlify.com/.
2. In the Netlify dashboard, choose **Add new project** and the manual deploy / drag-and-drop option.
3. Upload the extracted `beads-with-love-palnadu` folder (the folder containing `index.html`, not just the ZIP).
4. Netlify will publish the site and provide a `*.netlify.app` address.
5. In **Site configuration → Site details → Change site name**, choose an available name such as `beads-with-love-palnadu`. The resulting address will be `https://YOUR-SITE-NAME.netlify.app`.

## Change business details

### WhatsApp number
Open `app.js` and edit:
```js
const WHATSAPP_NUMBER = "919032302088";
```
Use digits only, with country code; do not include `+`, spaces or hyphens.

### Products and prices
Open `products.js`. Each product has:
- `id`: unique identifier
- `name`: product name
- `category`: must match one of the category labels in `app.js`
- `price`: sample price in INR; replace with your actual price
- `description`: short description
- `badge`: small product label
- `bg`, `bead`, `second`: placeholder artwork colours
- `image`: optional path to a product photo

### Add product photos
1. Copy your product photo into `assets/`, for example `assets/pastel-name-bracelet.jpg`.
2. Set that product's `image` value in `products.js` to `assets/pastel-name-bracelet.jpg`.
3. Use clear, well-lit photos with a similar crop for a consistent catalogue.

The uploaded reference photo, if available during packaging, is included as `assets/your-bracelet-photo.webp`. It is used in the hero and story sections. Replace it with your best brand/product photo when ready.

## Payments and order handling

This starter site does **not** collect payments, store orders in a database, or verify UPI transfers. Checkout sends the order and the customer's preferred payment method to your WhatsApp. Confirm stock, shipping charges, final amount and payment instructions manually before accepting an order.

- **UPI:** share your verified UPI ID or QR after confirming the order.
- **Cash on Delivery:** offer only if you can arrange and support COD delivery.
- **Payment link:** generate a payment link through a payment provider account you have set up; share it with the customer after confirming the order.

Do not add bank details, UPI IDs, payment keys or personal credentials to the public website code.

## Before launch

- Replace all sample product names, prices and descriptions with accurate details.
- Check each category and product image.
- Test WhatsApp checkout from a phone with WhatsApp installed.
- Add your actual delivery charges, shipping coverage, return/exchange policy and contact details.
- Add customer reviews only when you have genuine permission-based reviews.
- Consider a custom domain later; the Netlify subdomain is sufficient for the first launch.

## Project structure

```text
beads-with-love-palnadu/
├── index.html
├── styles.css
├── products.js
├── app.js
├── netlify.toml
├── README.md
└── assets/
    ├── logo.svg
    ├── logo-light.svg
    ├── favicon.svg
    └── your-bracelet-photo.webp  (if source photo was available)
```
