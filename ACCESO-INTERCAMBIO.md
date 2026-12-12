# Acceso a Intercambio y Subastas

Los perfiles que ya existen al activar el control mantienen su acceso. Para un perfil nuevo, ambas entradas del álbum muestran **Continuar con Google**, piden un alias y muestran **Pendiente de aprobación**. Jugar y guardar el álbum siguen funcionando sin esa aprobación.

El organizador, identificado por el UID de su cuenta habitual, verá **Solicitudes** junto a **Mi cuenta**. Solo esa cuenta tiene acceso a las solicitudes. El correo proviene de la identidad verificada por Firebase y no se guarda en la lista pública de jugadores.

## Activar en el proyecto existente

1. Haz un respaldo de las reglas publicadas y conserva cualquier cambio ajeno a Intercambio y Subastas. Instala solo el cambio de reglas revisado desde `database.rules.json`. La aprobación queda desactivada mientras no se active en el álbum.
2. En Firebase Authentication, identifica el UID exacto de la cuenta habitual del organizador. En Realtime Database, guarda ese UID (cadena) en `tradeModeration/adminUid`. No pongas el UID ni el correo real en el repositorio. No cambies los proveedores de acceso de los jugadores.
3. Publica el paquete del álbum y, desde esa misma cuenta, confirma que **Solicitudes** aparece junto a **Mi cuenta**. Pulsa **Activar aprobación**. En la primera activación se guarda, una sola vez y de forma atómica, el acceso de los perfiles existentes. No hay que aprobarlos nuevamente.
4. Si necesitas revertir la puesta en marcha, usa **Pausar aprobación**. Esto reabre los intercambios a quienes ya podían usarlos en el modo anterior. No borra perfiles ni partidas.

Los intercambios y las ventas ya iniciados pueden cerrarse o cancelarse; el control se aplica antes de iniciar un trato, una subasta o una nueva oferta. Retirar una oferta sigue permitido. El intercambio antiguo fuera del servidor se retira de la versión pública. Este filtro no sustituye un servidor que controle el inventario ni permite saber si dos Gmail pertenecen a la misma persona.
