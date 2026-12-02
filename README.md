# EnchanDress — Prototype Boutique Website

4-page Astro prototype website for **EnchanDress — Elegant Apparel** (50 Brookwood Ave, Carlisle, PA 17015), featuring locally cropped assets and a plum-and-botanical editorial aesthetic.

## Live Preview

- **GitHub Pages:** https://angry-tacoz.github.io/enchandress/

## Pages (Base Path: `/enchandress/`)

- `/enchandress/` — Home
- `/enchandress/collections/` — Dress Collections
- `/enchandress/about/` — About & Store Hours
- `/enchandress/contact/` — Visit & Contact Inquiry Prototype

## Marketing Strategy Deliverable

- [docs/EnchanDress_Marketing_Strategy.pdf](docs/EnchanDress_Marketing_Strategy.pdf)

## Local Development (Windows PowerShell)

Use `npm.cmd` if PowerShell execution policy restricts `npm.ps1`:

```powershell
npm.cmd install
npm.cmd run dev -- --host 127.0.0.1 --port 4323
```

Because `base: '/enchandress'` is configured in `astro.config.mjs`, open `http://127.0.0.1:4323/enchandress/` when previewing locally.

## Production Build

```powershell
npm.cmd run build
```

## Data Source

Publicly visible business details retrieved from EnchanDress's Facebook page (`https://www.facebook.com/EnchanDress626/`).
