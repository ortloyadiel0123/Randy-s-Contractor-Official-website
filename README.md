# Randy's Contractor Corp website

The whole website is one file: `index.html`. Its styling is in the `<style>` tag at the top and its JavaScript in the `<script>` tag at the bottom. The photos and logo are in the `img` folder, which must stay next to `index.html`.

## What is here
- Six sections in one page: Inicio, Servicios, Proyectos, Equipo, Nosotros, Contacto. The menu switches between them.
- Spanish first, with an English button. Spanish is the text in the page; English is in each `data-en` attribute.
- A quote form that emails each request through EmailJS. Until EmailJS is set up, or if a send fails, the form opens the visitor's email app instead, so no request is lost.

## See it on your computer
Double-click `index.html`.

## Set up the quote emails (EmailJS)
1. At emailjs.com, in **Email Services**, add a service (for example Gmail) and copy its **Service ID**. This can be your own Gmail; you don't need Randy's account.
2. In **Email Templates**, create a template:
   - **To Email:** `randyspoolservices@gmail.com`
   - **From Name:** `{{from_name}}` (Randy's inbox shows the customer's name as the sender)
   - **Reply To:** `{{reply_to}}` (when Randy hits Reply, it goes straight to the customer)
   - **Subject:** `Cotización: {{servicio}} - {{nombre}}`
   - **Content:**
     ```
     Nombre: {{nombre}}
     Teléfono: {{telefono}}
     Correo: {{correo}}
     Pueblo: {{pueblo}}
     Servicio: {{servicio}}
     Idioma del cliente: {{idioma}}

     {{mensaje}}
     ```
   Copy the template's **Template ID**.
3. In **Account → General**, copy the **Public Key**.
4. In `index.html`, find `EMAILJS` near the top of the `<script>` tag and replace `YOUR_PUBLIC_KEY`, `YOUR_SERVICE_ID` and `YOUR_TEMPLATE_ID` with the three values.
5. In **Account → Security**, it's worth adding the site's web address to the allowed domains once it's live, so nobody else can use the key.

The public key is meant to be in the page; it is not a password.

## Publish
Any static host works (Netlify, GitHub Pages, Vercel). On Netlify: **Add new site → Import an existing project → GitHub**, pick this repository and deploy with the default settings. Every change pushed to this repository goes live automatically.

## Still to confirm with the owner
- The steps under "Cómo trabajamos", the common questions and the service descriptions.
- That the three remodel photos are the same job.
- The type of truck for rent.
- That the clients are fine with photos of their property being public.
- Real customer reviews, warranty or years in business can be added only if the owner provides them.
