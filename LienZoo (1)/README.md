# LIENZOO · Web responsive

Sitio estático listo para GitHub Pages. No necesita instalar dependencias ni compilar.

## Publicar
1. Descomprime el ZIP.
2. Sube TODO el contenido a la raíz de tu repositorio. `index.html` debe quedar en la raíz, junto con los CSS, los JavaScript y la carpeta `assets`. No subas solamente el ZIP ni solamente `index.html`.
3. En el repositorio abre Settings → Pages.
4. En Source elige Deploy from a branch; selecciona la rama que contiene los archivos (normalmente main) y la carpeta /(root). Guarda.
5. GitHub mostrará el enlace cuando termine la publicación.

Referencia oficial: https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Archivos
- index.html: estructura y carga del sitio.
- styles.css y features.css: identidad visual y adaptación móvil.
- catalog.js: catálogo de artistas y obras.
- features.js, journey.js y app.js: navegación y funciones del prototipo.
- assets/: fotografías, ilustraciones, logo y tipografías.
- .nojekyll: publicación estática sin procesamiento Jekyll.

Las rutas de recursos son relativas para que las imágenes y fuentes funcionen también en un repositorio con subcarpeta.

## Alcance
Cuentas, mensajes, obras añadidas y tarifas editadas se guardan en el navegador. No hay autenticación real, servidor de mensajería, pagos ni comunicación entre dispositivos. Las tarifas del catálogo son simulaciones. No se incluyen perfiles ni mensajes utilizados durante las pruebas.

Las fotografías y créditos corresponden al material del proyecto. No se otorga una licencia adicional sobre obras de terceros.
