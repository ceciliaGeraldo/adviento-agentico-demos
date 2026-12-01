// Descuentos vigentes. Los de monto fijo están en pesos.
const PORCENTAJE = { NAVIDAD10: 10 };
const MONTO_FIJO = { ADVIENTO25: 25000 };

export function aplicarDescuento(subtotal, codigo) {
  if (codigo in PORCENTAJE) {
    return Math.round(subtotal - (subtotal * PORCENTAJE[codigo]) / 100);
  }
  if (codigo in MONTO_FIJO) {
    return subtotal - MONTO_FIJO[codigo];
  }
  return subtotal;
}
