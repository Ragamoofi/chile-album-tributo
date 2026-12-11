# Activar los intercambios en vivo (Firebase, gratis)

El juego ya trae todo el código. Falta crear la base de datos (5 minutos, una sola vez):

1. Entra a https://console.firebase.google.com con tu cuenta de Google y crea un proyecto (sin Google Analytics).
2. **Authentication → Comenzar → Método de acceso → Anónimo → Habilitar.**
3. **Realtime Database → Crear base de datos** (cualquier región, "modo bloqueado").
4. Pestaña **Reglas**: pega el contenido de `database.rules.json` y pulsa **Publicar**.
5. Rueda de ajustes → **Configuración del proyecto → General → Tus apps → Web (</>)**, registra la app y copia el bloque `firebaseConfig`.
6. Pégalo en `firebase-config.js` así:

```js
window.FB_CONFIG={ apiKey:"...", authDomain:"...", databaseURL:"https://TU-PROYECTO-default-rtdb.firebaseio.com", projectId:"...", appId:"..." };
```

Después haz `git add -A`, `git commit` y `git push`. Los intercambios se activan solos.

La `apiKey` de Firebase no es secreta: va en el sitio público y la protegen las reglas.

## Actualizar de una versión anterior (834 o menos láminas)
GitHub Pages actualiza el juego, pero **no** publica las reglas de Firebase. En el proyecto Firebase ya configurado, entra a **Realtime Database → Reglas** y publica el archivo [database.rules.json](database.rules.json) de esta revisión. No borres ni reemplaces los datos de la base. Conserva Authentication anónima y la misma configuración del juego.

La colección actual de 1.019 láminas usa 172 caracteres para su mapa de cartas. Las reglas antiguas solo admitían 120, y tampoco aceptaban propuestas con índices de cuatro dígitos. Las reglas nuevas conservan quién puede leer y escribir cada ruta y amplían los límites correspondientes.

Después de publicar, recarguen el álbum ambos jugadores. La lista solo mostrará repetidas de un perfil que esté actualizado y cuya cantidad de cartas coincida con su inventario. Si alguien sigue desconectado, no se ofrecerán sus repetidas antiguas.

## Activar cuentas y guardado del álbum

En el proyecto Firebase que ya usa el álbum, habilita **Correo electrónico/contraseña** en **Authentication → Método de acceso**. Habilita también **Google** y elige un correo de asistencia para el proyecto. Mantén **Anónimo** habilitado para los invitados y para vincular sus cuentas actuales. Confirma que `ragamoofi.github.io` esté autorizado en **Authentication → Configuración → Dominios autorizados**.

Publica la regla nueva de `albumSaves` en **Realtime Database → Reglas** antes de habilitar las cuentas. Si la consola tiene reglas adicionales, conserva esas reglas al incorporar la ruta. Cada cuenta tiene acceso privado a un álbum, identificado por su UID de Firebase. El alias público de intercambios sigue siendo independiente del correo.

Para vincular un álbum local, abre **Vincular mi álbum** junto a **Intercambios** en el navegador que contiene el progreso. También puedes entrar por **Mi cuenta → Crear cuenta con esta partida**. Puedes completar el vínculo con Google o con correo y contraseña. Ambos métodos conservan el UID, el alias, el código de jugador y el registro de regalos. **Entrar** desde otro navegador abre el progreso guardado en la cuenta. Los álbumes de invitado y los de cuentas existentes no se fusionan automáticamente.

Después de preparar Firebase, cambia `window.ALBUM_ACCOUNTS_ENABLED` a `true` en `firebase-config.js` y actualiza la versión de ese archivo en `index.html`. Con el interruptor desactivado se muestran los formularios con sus campos bloqueados y se permite jugar como invitado.

Prueba con dos navegadores. Crea una cuenta desde un navegador con progreso, guarda una modificación e inicia sesión desde el otro. Revisa la colección, los sobres, el alias y las recompensas. Si los dos navegadores guardan cambios distintos, el juego ofrece cargar la versión más reciente de la nube y exportar los cambios pendientes. En un equipo compartido, usa **Mi cuenta → Cerrar sesión**.

## Activar las subastas

Entra a **Realtime Database → Reglas** en la consola de Firebase, pega el contenido de [database.rules.json](database.rules.json) y pulsa **Publicar**. Esta revisión agrega la ruta `auctions`. Sin ese paso la pestaña **Subastas** avisa que todavía no está activada; el resto de los intercambios sigue igual.

## Activar el 1 vs 1 de MANO A MANO

El juego de cartas (`mano-a-mano/`) usa esta misma base para las partidas 1 vs 1, en la ruta `manoSalas`. Entra a **Realtime Database → Reglas**, pega el contenido de [database.rules.json](database.rules.json) y pulsa **Publicar**. Sin ese paso, al crear una sala el juego avisa que el 1 vs 1 todavía no está activado; el desafío y la partida rápida funcionan igual.

- Lobby: quien abre una sala aparece en la lista de salas abiertas mientras esté conectado. Otro jugador pide unirse y el dueño acepta o rechaza; quien fue rechazado no puede volver a pedir en esa sala.
- El nombre de cada jugador es su alias del álbum, y su identidad es la misma cuenta de Firebase del álbum.
- La mano y el mazo de cada jugador no se guardan en la base: solo cuántas cartas tiene y un sello (SHA-256) de su mazo. Cada carta se conoce recién cuando se juega. Al terminar, los dos revelan su mazo y cada celular repite la partida para comprobar que nadie jugó una carta que no tenía.
- Cada jugada se escribe una sola vez y solo la puede escribir su dueño. Los gestos en vivo (qué carta mira, mensajes rápidos) van en `v` y se sobrescriben.
- Si ya habías publicado las reglas anteriores del 1 vs 1, publica estas de nuevo: cambiaron.
- Las salas de más de dos días se pueden borrar desde la consola sin afectar a nadie.
- Para probar en este computador, abre el juego con `?local` en dos pestañas: usa un servidor falso entre pestañas y no toca la base real.

## Novedades (clasificación, reloj y revancha)

Las reglas de `database.rules.json` cambiaron otra vez: **hay que volver a publicarlas** en
Firebase → Realtime Database → Reglas (copiar todo el archivo y «Publicar»). Agregan:

- `manoSalas/…/u`, `ab`, `f`, `rm`, `nx`, `pa`, `pu`: reloj de turno (75 s), reclamar la victoria si el rival
  lleva 2 minutos sin jugar, resultado acordado por los dos, revancha y desafío privado por alias.
- `manoRanking/<mes>/<uid>`: la clasificación. Cada jugador solo escribe su propia fila, solo una vez por sala,
  y solo si la sala muestra que ganó, perdió o empató de verdad. Los puntos no pueden subir ni bajar más de 40.
- `manoRankingUsadas`: marca qué salas ya se contaron.
- `manoErrores/<uid>`: avisos de errores del juego (solo el mensaje, máximo 5 por visita), para poder arreglarlos.

Premios de temporada (se cobran en el juego al mes siguiente, con al menos 5 partidas):
Bronce 3 sobres · Plata 5 sobres y 1 sobre dorado · Oro 5 sobres y 3 sobres dorados · Leyenda chilena 2 Godpacks y 3 sobres dorados.

**Pendiente, necesita el plan pagado de Firebase (Blaze):** que un servidor reparta las cartas. Hoy cada jugador
baraja su propio mazo con un sello; el rival no puede ver tu mano y al final se comprueba todo, pero uno sí
podría conocer el orden de su propio mazo.
