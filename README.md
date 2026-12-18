# لمسة آية | Lamsat Aya

An Arabic right-to-left online store: browse products, build a cart, and send the order straight to WhatsApp.

**[Live demo](https://ehabmahmoudramadan-crypto.github.io/lamsat-aya/)**

## What it does

- Store front with hero, categories, products, about, customer reviews and a policy section
- Cart sidebar that keeps its contents in `localStorage`, so the cart survives a reload
- Delivery rule: free over 500, otherwise 50
- Order form with name, phone, a second phone, governorate and address, plus a live order summary
- Sending the order builds a WhatsApp message with the items and the totals, then opens WhatsApp

## Tech

HTML, CSS and vanilla JavaScript, with Font Awesome for icons. The products live in a `products` array in `script.js`.

## Running it

Open `index.html`.

## Honest note

No payment gateway and no server. The order arrives as a WhatsApp message, which is how the shop takes orders.
