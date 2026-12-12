# Randy's Contractor Corp website

The whole website is one file: `index.html`. Its styling is in the `<style>` tag at the top and its JavaScript in the `<script>` tag at the bottom. The photos and logo are in the `img` folder, which must stay next to `index.html`.

## What is here
- Six sections in one page: Inicio, Servicios, Proyectos, Equipo, Nosotros, Contacto. The menu switches between them.
- Spanish first, with an English button. Spanish is the text in the page; English is in each `data-en` attribute.
- A quote form that sends through Netlify Forms. If the page is opened anywhere else (for example by double-clicking it on a computer), the form opens the visitor's email app instead.

## See it on your computer
Double-click `index.html`.

## Publish on Netlify
1. Create a free account at netlify.com.
2. **Add new site → Import an existing project → GitHub**, and pick this repository. Leave every setting as it is and deploy.
3. To get each quote request by email: **Site configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification**, choose the form `cotizacion` and enter `randyspoolservices@gmail.com`. Requests also stay listed under **Forms** in Netlify.

Every change pushed to this repository goes live automatically.

## Still to confirm with the owner
- The steps under "Cómo trabajamos", the common questions and the service descriptions.
- That the three remodel photos are the same job.
- The type of truck for rent.
- That the clients are fine with photos of their property being public.
- Real customer reviews, warranty or years in business can be added only if the owner provides them.
