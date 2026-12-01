// Genera los archivos de "ruido" de la demo: logs largos y un volcado de pedidos.
// Es determinista: siempre produce el mismo contenido.
// Uso: node scripts/generar-ruido.js <carpeta-destino>
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const destino = process.argv[2];
if (!destino) {
  console.error('Uso: node scripts/generar-ruido.js <carpeta-destino>');
  process.exit(1);
}

// Generador pseudoaleatorio con semilla fija para que el ruido sea reproducible.
let semilla = 2026;
function azar(max) {
  semilla = (semilla * 1103515245 + 12345) % 2147483648;
  return semilla % max;
}

const RUTAS = ['/carrito', '/catalogo', '/pago', '/envio', '/cuenta', '/buscar'];
const MENSAJES = [
  'solicitud atendida',
  'cache renovada',
  'sesion validada',
  'consulta al catalogo completada',
  'tiempo de respuesta dentro del limite',
];

function hora(i) {
  const segundos = 8 * 3600 + i * 7;
  const h = String(Math.floor(segundos / 3600)).padStart(2, '0');
  const m = String(Math.floor((segundos % 3600) / 60)).padStart(2, '0');
  const s = String(segundos % 60).padStart(2, '0');
  return `2026-12-01T${h}:${m}:${s}Z`;
}

function log(lineas, pedidoConError) {
  const salida = [];
  for (let i = 0; i < lineas; i++) {
    const ruta = RUTAS[azar(RUTAS.length)];
    const pedido = 4000 + azar(1000);
    salida.push(
      `${hora(i)} INFO  ${ruta} pedido=${pedido} ms=${20 + azar(300)} ${MENSAJES[azar(MENSAJES.length)]}`,
    );
    if (pedidoConError && i === Math.floor(lineas * 0.63)) {
      salida.push(
        `${hora(i)} ERROR /pago pedido=4821 codigo=ADVIENTO25 subtotal=18000 motivo="descuento mayor que el total" origen=src/pagos.js`,
      );
    }
  }
  return salida.join('\n') + '\n';
}

mkdirSync(join(destino, 'logs'), { recursive: true });
mkdirSync(join(destino, 'data'), { recursive: true });
writeFileSync(join(destino, 'logs', 'app-1.log'), log(500, false));
writeFileSync(join(destino, 'logs', 'app-2.log'), log(500, true));
writeFileSync(join(destino, 'logs', 'app-3.log'), log(500, false));

const pedidos = [];
for (let i = 0; i < 400; i++) {
  pedidos.push({
    id: 4000 + i,
    cliente: `cliente-${azar(900)}`,
    subtotal: 5000 + azar(60) * 1000,
    codigo: ['', 'NAVIDAD10', 'ADVIENTO25'][azar(3)],
    estado: 'pagado',
  });
}
writeFileSync(join(destino, 'data', 'pedidos.json'), JSON.stringify(pedidos, null, 2) + '\n');

console.log(`Ruido generado en ${destino}: logs/app-1..3.log y data/pedidos.json`);
