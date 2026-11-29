# La Portada

Una primera página de periódico que une los medios que tú eliges, leyendo sus RSS oficiales.

- La noticia siempre se abre en la web del medio.
- Barras de sesgo y rigor según Media Bias/Fact Check (cuando existen).
- Agrupa la misma historia contada por varios medios para contrastarla.

## Instalar en el móvil

1. Entra en **Releases → La Portada (última versión)**.
2. Descarga **la-portada.apk** y ábrela. Android pedirá permitir instalar apps de esta fuente.

## Windows

Descarga **la-portada.exe** de la misma release y ábrelo; no necesita instalación. La primera vez Windows puede avisar porque no está firmado: *Más información → Ejecutar de todas formas*.

Cada cambio en `main` compila una APK y un .exe nuevos automáticamente (pestaña **Actions**).

## Estructura

- `www/index.html`: toda la app (HTML, CSS y JS).
- `capacitor.config.json`: configuración de Capacitor (lectura de RSS nativa, sin CORS).
- `.github/workflows/apk.yml`: compilación en GitHub Actions.
- `desktop/`: versión de Windows con Electron.
- `ci/debug.keystore`: firma fija de desarrollo para poder actualizar sin desinstalar.
