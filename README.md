# Carta con QR por mesa (Firebase, plan gratuito)

Web que se abre al escanear el QR de una mesa. Carrito con extras, varios pedidos por mesa, panel de cocina y panel de sala. Pago en caja.

## Archivos
- `docs/index.html`: carta y carrito del cliente
- `docs/staff.html`: cocina, sala (activar/cerrar mesas y ver cuenta) y carta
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
