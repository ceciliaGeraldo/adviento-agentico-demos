// Servidor MCP mínimo del calendario Adviento Agéntico.
// Expone dos herramientas por stdio: concepto_del_dia y buscar_concepto.
// Importante: en un servidor stdio, stdout es el canal del protocolo.
// Nunca uses console.log; para mensajes de diagnóstico usa console.error.
import { readFileSync } from 'node:fs';
import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { z } from 'zod';

const CONCEPTOS = JSON.parse(
  readFileSync(new URL('./conceptos.json', import.meta.url), 'utf8'),
);

function texto(contenido) {
  return { content: [{ type: 'text', text: contenido }] };
}

function formatear(c) {
  return `Día ${c.dia}: ${c.concepto}\n${c.resumen}\nDemo: ${c.carpeta}`;
}

// Quita tildes y pasa a minúsculas para que "telemetria" encuentre "Telemetría".
function normalizar(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

function crearServidor() {
  const servidor = new McpServer({ name: 'adviento', version: '1.0.0' });

  servidor.registerTool(
    'concepto_del_dia',
    {
      description:
        'Devuelve el concepto de ingeniería agéntica que corresponde a un día (1 a 24) del calendario Adviento Agéntico, con su resumen y la carpeta de su demo.',
      inputSchema: z.object({
        dia: z.number().int().min(1).max(24).describe('Día del calendario, de 1 a 24'),
      }),
    },
    async ({ dia }) => texto(formatear(CONCEPTOS[dia - 1])),
  );

  servidor.registerTool(
    'buscar_concepto',
    {
      description:
        'Busca conceptos del calendario Adviento Agéntico cuyo nombre o resumen contenga un texto. Devuelve los días que coinciden.',
      inputSchema: z.object({
        texto: z.string().min(2).describe('Texto a buscar, por ejemplo "contexto" o "permisos"'),
      }),
    },
    async ({ texto: consulta }) => {
      const buscado = normalizar(consulta);
      const encontrados = CONCEPTOS.filter((c) =>
        normalizar(`${c.concepto} ${c.resumen}`).includes(buscado),
      );
      if (encontrados.length === 0) {
        return texto(`Ningún concepto del calendario menciona "${consulta}".`);
      }
      return texto(encontrados.map(formatear).join('\n\n'));
    },
  );

  return servidor;
}

serveStdio(crearServidor, {
  onerror: (error) => console.error('Error en el servidor MCP adviento:', error),
});
console.error('Servidor MCP adviento escuchando por stdio');
