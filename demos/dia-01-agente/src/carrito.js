import { aplicarDescuento } from './descuento.js';

// Suma precio por cantidad de cada producto del carrito.
export function subtotal(items) {
  return items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
}

// Total a pagar: el subtotal con el descuento del código, si lo hay.
export function total(items, codigo) {
  return aplicarDescuento(subtotal(items), codigo);
}
