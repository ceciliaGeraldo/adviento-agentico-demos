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

test('subtotal de un carrito vacío es 0', () => {
  assert.equal(subtotal([]), 0);
});

test('total sin código no aplica descuento', () => {
  assert.equal(total(carrito), 22000);
});

test('total con NAVIDAD10 descuenta 10 %', () => {
  assert.equal(total(carrito, 'NAVIDAD10'), 19800);
});

test('total con ADVIENTO25 descuenta 25 %', () => {
  assert.equal(total(carrito, 'ADVIENTO25'), 16500);
});

test('un código desconocido no aplica descuento', () => {
  assert.equal(total(carrito, 'NOEXISTE'), 22000);
});
