// Prueba el servidor como lo haría Claude Code: lo arranca por stdio con el
// cliente oficial de MCP, lista sus herramientas y las llama.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const servidor = fileURLToPath(new URL('../servidor.js', import.meta.url));
let cliente;

before(async () => {
  cliente = new Client({ name: 'prueba-adviento', version: '1.0.0' });
  await cliente.connect(
    new StdioClientTransport({ command: process.execPath, args: [servidor], stderr: 'ignore' }),
  );
});

after(async () => {
  await cliente.close();
});

test('expone las dos herramientas', async () => {
  const { tools } = await cliente.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ['buscar_concepto', 'concepto_del_dia']);
});

test('concepto_del_dia devuelve el concepto del día pedido', async () => {
  const resultado = await cliente.callTool({ name: 'concepto_del_dia', arguments: { dia: 17 } });
  assert.match(resultado.content[0].text, /^Día 17: Feedback flywheel/);
});

test('concepto_del_dia rechaza un día fuera del calendario', async () => {
  const resultado = await cliente.callTool({ name: 'concepto_del_dia', arguments: { dia: 25 } });
  assert.equal(resultado.isError, true);
});

test('buscar_concepto ignora tildes y mayúsculas', async () => {
  const resultado = await cliente.callTool({ name: 'buscar_concepto', arguments: { texto: 'TELEMETRIA' } });
  assert.match(resultado.content[0].text, /Día 16: Telemetría/);
});

test('buscar_concepto avisa cuando no hay coincidencias', async () => {
  const resultado = await cliente.callTool({ name: 'buscar_concepto', arguments: { texto: 'blockchain' } });
  assert.match(resultado.content[0].text, /Ningún concepto/);
});
