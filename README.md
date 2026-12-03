# CHILE · Álbum Tributo

Juego de colección en HTML/CSS/JS puro: 504 láminas chilenas en 22 secciones, sobres con apertura animada, láminas plateadas, doradas y holográficas, misiones y regalo diario. El progreso se guarda en el navegador (localStorage).

## Publicar en GitHub Pages
1. Sube `index.html`, `style.css`, `cards.js` y `game.js` a un repositorio.
2. En el repositorio: Settings → Pages → Branch `main` / carpeta `/ (root)` → Save.
3. Tu álbum quedará en `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

## Probar en local
`node serve.js` y abre http://localhost:5173

## Agregar o cambiar láminas
Edita `cards.js`: cada línea es `Nombre|emoji|descripción`. La rareza se asigna sola por posición en la sección.

## Biografías, imágenes reales y láminas partidas

- Cada lámina tiene una **ficha biográfica** (archivos `bios1.js`, `bios2.js`, `bios3.js`, formato `Nombre|texto`, por sección en el mismo orden que `cards.js`). Se ve al tocar una lámina pegada y al abrir sobres.
- Para usar **imágenes reales**, agrega un 4º campo en `cards.js`: `Nombre|emoji|descripción|imagenes/archivo.jpg`.
- **Láminas dobles (1/2, 2/2)** y **cuádruples tipo puzle (1/4 a 4/4)**: la imagen se parte entre las cartas. Se usa la imagen (o emoji) de la **primera carta del grupo** y se corta en 2 o en 4. Usa una imagen horizontal (2:1.4 aprox.) para las dobles y una cuadrada-ish para las cuádruples.
