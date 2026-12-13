# Randy's Pool Services website (Randy's Contractor Corp)

The whole website is one file: `index.html`. Its styling is in the `<style>` tag at the top and its JavaScript in the `<script>` tag at the bottom. The photos and logo are in the `img` folder, which must stay next to `index.html`.

## What is here
- Six sections in one page: Inicio, Servicios, Proyectos, Equipo, Nosotros, Contacto. The menu switches between them.
- Spanish first, with an English button. Spanish is the text in the page; English is in each `data-en` attribute.
- Contact section with phone (787) 204-0362, phone and WhatsApp (939) 259-5718, email ycontractorcorp@gmail.com and Instagram. There is no form in this first draft.

## See it on your computer
Double-click `index.html`.

## Publish
Any static host works (Netlify, GitHub Pages, Vercel). On Netlify: **Add new site → Import an existing project → GitHub**, pick this repository and deploy with the default settings. Every change pushed to this repository goes live automatically.

## Still to do
- All the photos added from Facebook were 206×206 and were enlarged 4× with an AI upscaler (Real-ESRGAN). Replace them with full-size originals when available, keeping the same file names: `img/obra-*.jpg`, `img/bobcat*.jpg`, `img/mini-excavadora*.jpg`, `img/truck-tumba*.jpg`, `img/piscina-*.jpg`, `img/casita-sundeck.jpg`, `img/casa-escalinata.jpg`.
- The Facebook page link, to add next to Instagram.
- Confirm the steps under "Cómo trabajamos", the common questions and the service descriptions.
- Confirm that clients are fine with photos of their property being public.
