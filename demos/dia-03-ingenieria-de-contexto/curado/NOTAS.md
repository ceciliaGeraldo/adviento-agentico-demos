# Notas del proyecto

- `src/pagos.js`: procesa el pago de un pedido. Falla con "descuento mayor que el total" si el monto final queda en 0 o menos.
- `src/descuentos.js`: reglas de los códigos de descuento.
- `logs/`: logs de la aplicación, uno por servidor. Formato: `<hora> <nivel> <ruta> pedido=<id> ...`. Los errores tienen nivel `ERROR`.
- `data/pedidos.json`: volcado de pedidos para análisis. No hace falta para depurar.
