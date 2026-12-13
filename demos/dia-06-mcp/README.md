# Día 6: MCP

Esta demo conecta Claude Code a **un servidor MCP mínimo** que sabe algo que el modelo no sabe: los 24 conceptos de este calendario.

El servidor (`servidor.js`) usa el SDK oficial de MCP para TypeScript (v2), corre por stdio y expone dos herramientas:

| Herramienta | Entrada | Qué devuelve |
| --- | --- | --- |
| `concepto_del_dia` | `dia` (1 a 24) | El concepto de ese día, su resumen y la carpeta de su demo. |
| `buscar_concepto` | `texto` | Los conceptos cuyo nombre o resumen contienen ese texto (sin importar tildes ni mayúsculas). |

Los datos están en `conceptos.json`. Claude Code arranca el servidor solo, a partir de `.mcp.json`.

## Requisitos

- Node 20 o superior.
- [Claude Code](https://code.claude.com/docs).

No hace falta ninguna credencial.

## Cómo correr la demo

Todos los comandos se corren dentro de `demos/dia-06-mcp`.

1. Instala las dependencias (versiones fijas, con `package-lock.json`) y prueba el servidor:

   ```bash
   npm install
   npm test
   ```

2. Abre Claude Code. La primera vez te preguntará si quieres usar el servidor `adviento` de `.mcp.json`: acéptalo.

   ```bash
   claude
   ```

3. Comprueba que está conectado:

   ```text
   /mcp
   ```

4. Pregúntale algo que no podría saber sin el servidor:

   ```text
   ¿Qué concepto toca el día 17 del calendario Adviento Agéntico y con qué otros días se relaciona? Responde en tres líneas.
   ```

5. Para volver a grabar: `./scripts/reset.sh`. Si quieres que vuelva a aparecer la pregunta de aprobación del servidor, usa `./scripts/reset.sh --aprobacion` (ojo: esto olvida las aprobaciones de servidores de `.mcp.json` de todos tus proyectos, no solo de este).

### Para mostrar el contraste sin servidor (opcional)

```bash
claude --strict-mcp-config
```

Con `--strict-mcp-config` y sin `--mcp-config`, Claude Code no carga ningún servidor MCP. Haz la misma pregunta, agregando "sin leer archivos del repositorio": el agente dirá que no tiene esa información.

## Qué debería verse

- `/mcp` muestra el servidor `adviento` conectado.
- Al hacer la pregunta, Claude Code llama a `concepto_del_dia` (y normalmente a `buscar_concepto`) y responde que el día 17 es "Feedback flywheel", relacionado con la telemetría (día 16), las evals (día 15) y el harness que se mejora solo (día 18).
- No aparece ningún diálogo de permiso para las herramientas: `.claude/settings.json` las permite.

## Lo que se comprobó al preparar la demo

- `npm test` (5 pruebas): arranca el servidor por stdio con el cliente oficial de MCP, lista las dos herramientas, las llama y comprueba la validación (un día fuera de rango devuelve error).
- Con `claude -p --mcp-config .mcp.json --strict-mcp-config --model sonnet`: el servidor quedó `connected`, el agente llamó a `concepto_del_dia` y `buscar_concepto` y respondió correctamente.
- Sin servidor (`--strict-mcp-config`): el agente intentó leer el README de la raíz del repositorio (el permiso fue rechazado) y respondió que no tenía esa información y que no la iba a inventar. Por eso, en el contraste conviene pedirle que no lea archivos.
- `/mcp` en modo no interactivo: "1 MCP server(s): 1 connected".

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `servidor.js` | El servidor MCP: `McpServer`, `registerTool` con esquemas de zod y `serveStdio`. |
| `conceptos.json` | Los 24 conceptos con su resumen y carpeta. |
| `.mcp.json` | Declara el servidor `adviento` para Claude Code (alcance de proyecto). |
| `.claude/settings.json` | Permite las dos herramientas del servidor sin pedir permiso. |
| `test/servidor.test.js` | Prueba el servidor con el cliente oficial, como lo haría Claude Code. |
| `package.json`, `package-lock.json` | Dependencias con versiones fijas: `@modelcontextprotocol/server` 2.4.0, `zod` 4.6.7 y, solo para las pruebas, `@modelcontextprotocol/client` 2.4.0. |
| `scripts/reset.sh` | Restaura la carpeta desde git y borra la configuración local (no borra `node_modules/`). |

Dos detalles del servidor:

- En un servidor stdio, la salida estándar es el canal del protocolo. Por eso el servidor nunca usa `console.log`; los mensajes de diagnóstico van por `console.error`.
- `.mcp.json` usa `${CLAUDE_PROJECT_DIR:-.}/servidor.js`. La documentación indica que `CLAUDE_PROJECT_DIR` se define en el entorno del servidor, no en el de Claude Code, y que para usarlo en `args` hace falta un valor por defecto. Como abres Claude Code en esta carpeta, se usa el valor por defecto `.`.

## Limitaciones

- **Aprobación y confianza.** Los servidores de `.mcp.json` necesitan tu aprobación, y Claude Code ignora los permisos del proyecto hasta que aceptas el diálogo de confianza de la carpeta.
- **SDK v2.** Esta demo usa el SDK v2 (paquetes `@modelcontextprotocol/server` y `@modelcontextprotocol/client`), que reemplaza al paquete único `@modelcontextprotocol/sdk` de la v1. Muchos ejemplos en internet todavía usan la v1.

## Qué no está verificado

- Cómo resuelve Claude Code las rutas relativas en `command` y `args` de `.mcp.json` no aparece en la documentación revisada. Por eso se usa `${CLAUDE_PROJECT_DIR:-.}`, que sí está documentado. Si abres Claude Code desde otra carpeta, el servidor no arrancará.
- La regla de permisos con el nombre completo (`mcp__adviento__concepto_del_dia`) se tomó de un resumen de la documentación de MCP. En la prueba no interactiva con `--settings` no hubo diálogos de permiso, lo que es consistente, pero no se probó en una sesión interactiva.
- El comando `claude mcp reset-project-choices` se confirmó en la ayuda de la CLI 2.1.311; su texto exacto en la documentación venía de un resumen.

## Prueba manual antes de grabar

- [ ] `npm install` y `npm test` pasan (5 de 5).
- [ ] Al abrir `claude`, aparece la pregunta de aprobación del servidor `adviento`; acéptala.
- [ ] `/mcp` muestra `adviento` conectado. Si aparece como fallido, corre `node servidor.js` a mano: debe imprimir "Servidor MCP adviento escuchando por stdio" y quedarse esperando (sal con Ctrl+C).
- [ ] La pregunta del día 17 provoca llamadas a las herramientas `adviento`. Si el agente intenta leer el README del repositorio en vez de usar el servidor, agrega al prompt "usa las herramientas del servidor adviento".
- [ ] No aparecen diálogos de permiso para las herramientas MCP. Si aparecen, acepta el diálogo de confianza y revisa `/permissions`.

## Fuentes

- [MCP en Claude Code (`.mcp.json`, alcances, aprobación, `/mcp`)](https://code.claude.com/docs/en/mcp)
- [Permisos](https://code.claude.com/docs/en/permissions)
- [Referencia de la CLI (`--mcp-config`, `--strict-mcp-config`)](https://code.claude.com/docs/en/cli-reference)
- [Construir un servidor MCP (guía oficial, TypeScript)](https://modelcontextprotocol.io/docs/develop/build-server)
- [SDK de MCP para TypeScript v2](https://ts.sdk.modelcontextprotocol.io/v2/)
