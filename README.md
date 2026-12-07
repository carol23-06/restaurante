# Carta con QR por mesa (Firebase, plan gratuito)

Web que se abre al escanear el QR de una mesa. Carrito con extras, varios pedidos por mesa, panel de cocina y panel de sala. Pago en caja.

## Archivos
- `docs/index.html`: carta y carrito del cliente
- `docs/staff.html`: cocina, sala (activar/cerrar mesas y ver cuenta), carta, mesas y horarios
- `docs/horarios.js`: lógica de servicios (mediodía/noche)
- `docs/qr.html`: genera e imprime los QR de las mesas
- `firestore.rules`: seguridad (sesiones por mesa)

## Puesta en marcha
1. En [console.firebase.google.com](https://console.firebase.google.com) crea un proyecto.
2. Activa **Firestore Database** (modo producción) y **Authentication**: métodos *Anónimo* y *Correo/contraseña*.
3. Añade una app web y pega su configuración en `docs/firebase-config.js`.
4. En Authentication > Usuarios crea una cuenta de personal (email y contraseña) y copia su **UID**.
5. En Firestore crea a mano la colección `staff` con un documento cuyo ID sea ese UID con un campo `rol`: `"sala"` (solo ve el esquema de mesas y activa/cierra mesas), `"cocina"` (solo ve los pedidos) o `"admin"` (ve todo y edita carta y precios).
6. Instala la CLI y publica:
   ```
   npm i -g firebase-tools
   firebase login
   firebase use --add
   firebase deploy
   ```
7. Abre `https://TU-PROYECTO.web.app/staff.html`, entra y ve a **Carta > Cargar carta de ejemplo**.
8. Abre `https://TU-PROYECTO.web.app/qr.html`, genera los QR e imprímelos.

Alternativa a la CLI: pega `firestore.rules` en Firestore > Reglas, y sube `docs/` a GitHub Pages (añade tu dominio en Authentication > Configuración > Dominios autorizados).

## Carta y mesas
- La carta (`carta-data.js`) es la transcrita del PDF de Sushiko: mismas pestañas, números de plato, descripciones, alérgenos e iconos. El admin la carga en **Staff > Carta > Cargar / Restaurar carta del PDF**.
- **Capacidad de mesas** (pestaña *Mesas*, solo admin): 1-30 = 4 comensales, 31-45 = 2, 46-50 = 6. Sala la ve en cada mesa y puede escribir el tamaño del grupo para bloquear las mesas que no les caben. Las reglas de Firestore rechazan además cualquier intento de superar la capacidad.
- **Bebidas obligatorias**: el cliente ve en vivo cuántas le faltan, contando el carrito. Si quita la bebida o cancela el pedido, el contador vuelve a subir. Solo cuenta lo enviado a cocina.
- Tras actualizar, vuelve a publicar `firestore.rules` (se añaden `config/*` y el límite de comensales).

## Horarios, menús y cierre automático
- **Horarios de servicio** (pestaña *Mesas y horarios*, solo admin): por defecto mediodía 12:30-16:30 y noche 20:00-24:00. Para cerrar a medianoche se pone 00:00. Un servicio puede cruzar la medianoche (p. ej. 20:00-01:00). Se guardan en `config/servicios`.
- **Menú según la hora**: al activar una mesa se guarda en qué servicio está (`servicio`). El cliente solo ve los platos de ese servicio. En *Carta*, cada plato tiene un selector (mediodía y noche / solo mediodía / solo noche). Los precios (diario / especial) se siguen eligiendo al activar la mesa; por defecto es *diario* entre semana al mediodía y *especial* en el resto.
- **Solo se activan mesas dentro de un servicio.** Fuera de horario, los botones aparecen como *Cerrado*. Para probar fuera de horario, cambia temporalmente los horarios.
- **Cierre automático**: cada mesa caduca a la hora de cierre del servicio más el *margen de cierre* (0 a 30 min, por defecto 30), y nunca después de `HORAS_SESION`. Desde esa hora los clientes ya no pueden pedir (lo comprueban las reglas de Firestore). Sin Cloud Functions, quien marca la mesa como cerrada es cualquier panel de sala o admin que esté abierto (revisa cada 20 s).
- **Al cerrar una mesa** (cobrada o cierre automático) los pedidos que seguían pendientes pasan a *cancelado* y desaparecen de cocina; el código de la mesa se borra y el cliente ve *Mesa cerrada*. La cocina descarta además por sí sola los pedidos de mesas cerradas. Los pedidos ya servidos se conservan.
- **Últimos pedidos**: 30 minutos antes del cierre del servicio (configurable de 0 a 120 min en *Mesas y horarios*) los clientes ya no pueden pedir: ven el aviso "Cocina cerrada" y desaparecen los botones *Añadir*. Al activar la mesa se guarda la hora límite en `pedidosHasta` y las reglas de Firestore rechazan cualquier pedido posterior. Sala tampoco puede activar mesas nuevas pasada esa hora. La cuenta sigue visible.
- **Cierre automático** (espera tras el cierre = *margen de cierre*): además de cualquier panel de sala/admin abierto, ahora también cierran la mesa caducada el panel de cocina y el móvil del propio cliente (las reglas solo lo permiten pasada `expiresAt`). Cocina y cliente no borran el código de la mesa; se sobrescribe en la siguiente activación.
- Los cambios de horario solo afectan a las mesas que se activen después.
- **Hay que volver a publicar `firestore.rules`** (límite de pedidos y cierre por cocina/cliente).
- Sin emojis en la interfaz, salvo los iconos de la carta que distinguen pescado crudo/cocido, picante, vegetariano y carne.

## Cómo funciona la seguridad
- El QR solo lleva `?mesa=N`. No contiene ningún secreto.
- Al activar una mesa se genera un **código de 4 cifras** que solo ve el personal (colección `tablePins`). El cliente tiene que escribirlo para reclamar la mesa; las reglas de Firestore lo comprueban, así que no basta con conocer el enlace. Si el cliente cambia de móvil, sala pulsa **Código nuevo**.
- Sala pulsa **Activar** en una mesa: se crea una sesión nueva con ID aleatorio y caducidad (`HORAS_SESION`).
- El móvil que escribe el código correcto reclama esa sesión (su usuario anónimo queda como dueño). Solo él puede enviar pedidos.
- Al **Cobrar y cerrar**, la sesión muere. Un enlace del historial no sirve: mesa cerrada, o sesión nueva con otro dueño.
- La cuenta de cada mesa es un **contador** (`cuenta`) que suma el total de cada pedido al enviarlo. Al cobrar, sala lee ese número; no se recalcula nada.
- Cada rol ve solo lo suyo y las reglas lo hacen cumplir: `sala` mesas y cuentas, `cocina` pedidos, `admin` todo y la carta. Solo `admin` puede cambiar precios. Los clientes no tienen ninguna vía de edición.
- Los pedidos enviados no se pueden editar desde el cliente (las reglas solo permiten crear).

## Limitación conocida
En el plan gratuito no hay Cloud Functions, así que las reglas no pueden comprobar que el total de cada pedido coincide con los precios de la carta. Un cliente con conocimientos podría enviar precios falsos. Como se cobra en caja, el personal lo vería. Si quieres blindarlo, pasa al plan Blaze y valida el precio en una Cloud Function.

## Publicar con GitHub Pages (sin terminal)
1. Sube todo a un repositorio **público** de GitHub.
2. En el repositorio: Settings > Pages > Source: *Deploy from a branch*, rama `main`, carpeta `/docs`. Guarda.
3. La web queda en `https://TU-USUARIO.github.io/TU-REPOSITORIO/`.
4. En Firebase > Authentication > Configuración > Dominios autorizados, añade `TU-USUARIO.github.io`.
5. Pega el contenido de `firestore.rules` en Firebase > Firestore > Reglas y pulsa Publicar.
6. Abre `.../qr.html` en esa dirección para generar los QR.
