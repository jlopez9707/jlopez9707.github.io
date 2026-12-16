# Portfolio · Javier López Requejo

Sitio personal para captar clientes freelance de desarrollo de software a la medida.
Hecho con **Astro + Tailwind CSS**, bilingüe (español en `/`, inglés en `/en/`).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npx astro check  # comprobación de tipos
```

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Textos (ES/EN), servicios, experiencia | `src/i18n/ui.ts` |
| Nombre, email, redes, tecnologías | `src/i18n/ui.ts` → `profile`, `stack` |
| Secciones de la portada | `src/components/*.astro` |
| SEO, metadatos, tema claro/oscuro | `src/layouts/Layout.astro` |
| Colores de marca | `src/styles/global.css` → `@theme` |

## Añadir un proyecto

1. Copia `src/content/projects/ejemplo.es.md` como `mi-proyecto.es.md` (y `mi-proyecto.en.md` para inglés).
2. Rellena el frontmatter y pon `draft: false`.
3. Imágenes: ponlas junto al archivo y referencia con `cover: ./img/captura.png`.

La sección "Proyectos" y su enlace en el menú aparecen solos cuando hay al menos un proyecto publicado.
Las páginas se generan en `/proyectos/mi-proyecto/` y `/en/projects/mi-proyecto/`.

## Publicación (GitHub Pages)

Cada push a `main` ejecuta `.github/workflows/deploy.yml`, que compila y publica en
**https://jlopez9707.github.io**.

| Variable | Uso |
|---|---|
| `SITE_URL` | URL pública (canonical, sitemap, hreflang). Por defecto `https://jlopez9707.github.io`. Cámbiala si usas dominio propio. |
| `PUBLIC_WEB3FORMS_KEY` | Clave gratuita de [Web3Forms](https://web3forms.com) para activar el formulario de contacto. Créala como secreto del repo en *Settings → Secrets and variables → Actions*. Sin ella solo se muestran email y redes. |
