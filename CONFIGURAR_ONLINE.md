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
