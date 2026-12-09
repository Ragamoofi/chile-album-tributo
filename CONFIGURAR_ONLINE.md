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

- Cada sala guarda los dos jugadores, la semilla de la partida y la lista de jugadas. Solo cada jugador puede escribir sus propias jugadas, y cada jugada se escribe una sola vez.
- Las salas de más de dos días se pueden borrar desde la consola sin afectar a nadie.
- Para probar en este computador, abre el juego con `?local` en dos pestañas: usa un servidor falso entre pestañas y no toca la base real.
