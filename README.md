# Randy's Contractor Corp website

Bilingual (Spanish / English) site for a Puerto Rico pool construction, remodeling, repair and maintenance company that also rents heavy equipment. Plain HTML, CSS and JavaScript: no build step, made to be hosted on Netlify.

## Pages
| Address | Page |
|---|---|
| `/` | Inicio (home) |
| `/servicios/` | Servicios |
| `/proyectos/` | Proyectos (photo gallery) |
| `/equipo/` | Alquiler de equipo pesado |
| `/nosotros/` | Nosotros, cómo trabajamos, preguntas frecuentes |
| `/contacto/` | Quote form |
| `/gracias/` | Shown after the form is sent |
| `404.html` | Page not found |

Shared styles are in `css/site.css` and shared scripts in `js/site.js`. Spanish is the text in the page; the English version is in each element's `data-en` attribute (and `data-en-alt` for image descriptions). The visitor's language choice is remembered between pages.

## Publish on Netlify
1. Create a free account at netlify.com.
2. **Add new site → Import an existing project → GitHub**, and pick this repository. Leave the build command empty and the publish directory as `.` (already set in `netlify.toml`).
3. Netlify gives the site an address like `something.netlify.app`. You can rename it under **Site configuration → Site details → Change site name**.

Every push to the main branch republishes the site.

## Get quote requests by email
The form on `/contacto/` uses Netlify Forms (free up to 100 submissions a month). After the first deploy:
1. In Netlify open **Forms**. If asked, turn on form detection and redeploy.
2. Go to **Site configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification**.
3. Choose the form `cotizacion` and enter `randyspoolservices@gmail.com`.

Every request also stays listed under **Forms** in Netlify. Spam is filtered by Netlify and by a hidden honeypot field. The form only works on Netlify, not when opening the files on your computer.

## Preview on your computer
Double-click `index.html` (keep the folders next to it). All links and styles use relative paths, so the site also works from a subfolder such as GitHub Pages. Only the quote form needs Netlify to send.

## Custom web address (later)
Buy a domain (for example from Namecheap, Cloudflare or Netlify itself), then in Netlify go to **Domain management → Add a domain**. Once it's set, add a `sitemap.xml` with the full addresses and submit it in Google Search Console.

## Still to confirm with the owner
- The steps under "Cómo trabajamos", the common questions and the service descriptions.
- That the three remodel photos are the same job.
- The type of truck for rent.
- That the clients are fine with photos of their property being public.
- Real customer reviews, warranty or years in business can be added only if the owner provides them.
