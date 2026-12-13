// Porcentaje de descuento (0 a 100) asociado a cada código válido.
export const CODIGOS = {
  NAVIDAD10: 10,
  ADVIENTO25: 25,
};

// Suma precio por cantidad de cada producto del carrito.
export function subtotal(items) {
  return items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
}

// Total a pagar: el subtotal con el descuento del código, si lo hay.
export function total(items, codigo) {
  const monto = subtotal(items);
  const porcentaje = CODIGOS[codigo] ?? 0;
  return Math.round(monto - (monto * porcentaje) / 100);
}
