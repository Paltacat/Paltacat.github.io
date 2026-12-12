# Paltacat — Portafolio de Ignacia Vidal

Sitio: https://paltacat.github.io/

## Cosas que se editan seguido

Todo lo importante está al inicio de **`js/script.js`**, en el bloque `SITE`:

| Qué | Dónde |
| --- | --- |
| Email de contacto | `SITE.email` |
| Mostrar / ocultar "Available for studio & freelance work" | `SITE.openToWork` (`true` / `false`) |
| LinkedIn, ArtStation, Instagram, X, Vimeo | `SITE.links` — si un link queda vacío (`''`), su botón se oculta |
| Botón "Download CV" | Sube el PDF (ej. `assets/CV-Ignacia-Vidal.pdf`) y pon esa ruta en `SITE.links.cv` |

## Agregar una obra nueva a la galería

1. Copia la imagen a `assets/images/` (ej. `img61.png`).
2. Genera las versiones livianas (necesita `pip install pillow`):
   ```
   python scripts/generate_thumbs.py
   ```
   Esto crea `assets/images/thumbs/img61.webp` (grilla) y `assets/images/large/img61.webp` (visor).
   El original se mantiene y se usa en el botón "Full resolution".
3. En `js/script.js`, agrega una línea en `WORKS` donde quieras que aparezca:
   ```js
   { file: 'img61.png', w: 1920, h: 1080, cat: 'vis', title: 'Nombre del proyecto' },
   ```
   - `w` y `h`: ancho y alto de la imagen en píxeles.
   - `cat`: `vis` (Visual development), `char` (Character design) o `personal`.
   - `title`: opcional; aparece al pasar el mouse y en el visor.

El orden de `WORKS` es el orden en que se ve la galería: **pon lo mejor primero**.

## Subir cambios

Ver `Comandos para subir cosas a la pagina.txt`.
