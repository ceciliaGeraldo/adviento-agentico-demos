import { aplicarDescuento } from './descuentos.js';

// Procesa el pago de un pedido. Lanza un error si el monto final no es válido.
export function procesarPago(pedido) {
  const monto = aplicarDescuento(pedido.subtotal, pedido.codigo);
  if (monto <= 0) {
    throw new Error('descuento mayor que el total');
  }
  return { pedido: pedido.id, monto, estado: 'pagado' };
}
