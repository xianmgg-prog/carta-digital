# Carta digital (demo)

Carta de restaurante para el móvil, en castellano, gallego e inglés. Se abre con un enlace o un código QR, se puede instalar como app y funciona sin conexión después de la primera visita.

«Sete Socalcos» es un restaurante ficticio creado para esta demostración.

## Cambiar la carta

Platos, precios y vinos están en `datos.js`. Los textos de cada plato van en este orden: castellano, gallego, inglés.

Para usar una foto en lugar de la ilustración, súbela al repositorio y añade su ruta al plato: `foto: 'fotos/caballa.jpg'`.

## Reservas

Los días y horarios están en `datos.js`, en `reservas`. Por defecto es una demostración: la reserva se guarda solo en el móvil de quien la hace. Si se rellena `whatsapp` con un número, la petición se envía a ese número por WhatsApp y el restaurante la confirma respondiendo. No hay control automático de mesas libres.

## Publicar

En el repositorio: Settings, Pages, «Deploy from a branch», rama `main`, carpeta `/ (root)`.

## Tipografías

Faculty Glyphic e Instrument Sans, con licencia SIL Open Font License 1.1.
