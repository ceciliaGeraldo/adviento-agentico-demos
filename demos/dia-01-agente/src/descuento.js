// Reglas de descuento del carrito.

// Porcentaje de descuento (0 a 100) asociado a cada código válido.
export const CODIGOS = {
  NAVIDAD10: 10,
  ADVIENTO25: 25,
};

// Devuelve el monto final después de aplicar el descuento del código.
// Un código desconocido o ausente no aplica descuento.
export function calcularDescuento(monto, codigo) {
  const porcentaje = CODIGOS[codigo] ?? 0;
  return Math.round(monto - monto * porcentaje);
}
