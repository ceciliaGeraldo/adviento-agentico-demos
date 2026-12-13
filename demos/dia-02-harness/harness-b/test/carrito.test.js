import { test } from 'node:test';
import assert from 'node:assert/strict';
import { subtotal, total } from '../src/carrito.js';

const carrito = [
  { nombre: 'Taza', precio: 5000, cantidad: 2 },
  { nombre: 'Calendario de adviento', precio: 12000, cantidad: 1 },
];

test('subtotal suma precio por cantidad', () => {
  assert.equal(subtotal(carrito), 22000);
});

test('total con NAVIDAD10 descuenta 10 %', () => {
  assert.equal(total(carrito, 'NAVIDAD10'), 19800);
});
