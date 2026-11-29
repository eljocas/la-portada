# La Portada

**Abrir:** https://eljocas.github.io/la-portada/

Una primera página de periódico que une los medios que tú eliges, leyendo sus RSS oficiales. Funciona en cualquier navegador (iPad, iPhone, Android, Windows, Mac) y se puede instalar como app:

- **iPad / iPhone:** Safari → Compartir → Añadir a pantalla de inicio.
- **Android:** Chrome → menú ⋮ → Instalar app.
- **Windows / Mac:** Chrome o Edge → icono de instalar en la barra de direcciones.

## Cómo funciona

- GitHub descarga los RSS de todos los medios cada 30 minutos (`scripts/descargar.cjs`) y publica la web en GitHub Pages (`.github/workflows/web.yml`).
- La noticia siempre se abre en la web del medio.
- Valoraciones de sesgo y rigor (Media Bias/Fact Check) y confianza del público (Digital News Report España 2026) cuando existen; la guía "Cómo se valora" de la app lo explica todo.

## Estructura

- `www/index.html`: la app (HTML, CSS y JS).
- `www/medios.js`: lista de medios, RSS y valoraciones.
- `scripts/descargar.cjs`: descarga de RSS e imágenes.
