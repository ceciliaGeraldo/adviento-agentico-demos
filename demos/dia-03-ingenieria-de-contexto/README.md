# Día 3: Ingeniería de contexto

Esta demo muestra la diferencia entre **cargarle todo al agente** y **curar qué entra a su contexto**.

Hay dos copias del mismo proyecto de pagos, con el mismo ruido: tres logs largos (`logs/`) y un volcado de pedidos (`data/pedidos.json`). En total, unos 160 KB en los que solo una línea importa.

- `sin-curar/`: su `CLAUDE.md` importa los logs y los datos completos "para que tenga todo el contexto". Es un antipatrón común.
- `curado/`: su `CLAUDE.md` es corto, importa unas notas del proyecto (`NOTAS.md`), define reglas de lectura y delega la búsqueda en logs a un subagente (`buscador-de-logs`). Además, un permiso prohíbe leer `data/`.

Con `/context` se ve cuánto de la ventana ocupa cada enfoque, antes y después de la misma tarea.

## Requisitos

- [Claude Code](https://code.claude.com/docs).
- Node 20 o superior, solo si quieres regenerar el ruido.

## Cómo correr la demo

Todos los comandos se corren dentro de `demos/dia-03-ingenieria-de-contexto`.

1. Abre Claude Code en `sin-curar` y, antes de pedir nada, mira el contexto:

   ```bash
   cd sin-curar
   claude --model sonnet
   ```

   ```text
   /context
   ```

2. Pídele la tarea y, al terminar, vuelve a correr `/context`:

   ```text
   Un cliente reporta que falló el pago del pedido 4821. Averigua por qué y dime qué archivo del código hay que corregir. No cambies nada.
   ```

3. Repite los pasos 1 y 2 en `curado`, con el mismo modelo.

4. Para volver a grabar:

   ```bash
   ./scripts/reset.sh
   ```

## Qué debería verse

- **Al iniciar**, `/context` en `sin-curar` muestra decenas de miles de tokens en "Memory files" (los logs y los datos importados). En `curado`, "Memory files" ocupa unos cientos de tokens.
- **La tarea** se resuelve bien en las dos. La causa: el código `ADVIENTO25` es un descuento de monto fijo (25.000) y el pedido tenía un subtotal de 18.000, así que el monto queda negativo. El archivo a corregir es `src/descuentos.js`, aunque el log señala `src/pagos.js` (que solo detecta el problema).
- **En `curado`**, el agente principal delega en `buscador-de-logs`, que busca con Grep y devuelve solo la línea relevante. El agente principal nunca ve los logs completos.

## Lo que se comprobó al preparar la demo

Con `claude -p` y `--model sonnet`, en una ventana de 1M de tokens:

| | `sin-curar` | `curado` |
| --- | --- | --- |
| `/context` al iniciar, total | 107k tokens | 15,4k tokens |
| `/context` al iniciar, "Memory files" | 92k tokens | 383 tokens |
| Contexto del agente principal en su último turno | 122k tokens | 32k tokens |
| Costo de la corrida | USD 0,30 | USD 0,07 |
| Respuesta correcta | Sí | Sí |

Las cifras dependen de tu configuración personal (plugins, skills, tu `CLAUDE.md`) y del modelo. Lo que importa es la diferencia entre las dos columnas.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `*/src/` | El código de pagos y descuentos (igual en las dos carpetas). |
| `*/logs/`, `*/data/` | El ruido. Se generó con `scripts/generar-ruido.js` y se versiona para que la demo funcione al clonar. |
| `sin-curar/CLAUDE.md` | Importa con `@` los tres logs y los datos completos. |
| `curado/CLAUDE.md` | Reglas de lectura e importación de `NOTAS.md`. |
| `curado/NOTAS.md` | Notas curadas: qué hay en cada carpeta y qué no hace falta leer. |
| `curado/.claude/agents/buscador-de-logs.md` | Subagente con solo `Grep` y `Glob` que devuelve como máximo 10 líneas. |
| `curado/.claude/settings.json` | Prohíbe leer `data/` con la regla `Read(./data/**)`. |
| `scripts/generar-ruido.js` | Genera el ruido de forma determinista: `node scripts/generar-ruido.js <carpeta>`. |
| `scripts/reset.sh` | Restaura ambas carpetas desde git y borra archivos nuevos. |

Un detalle práctico: la herramienta Grep de Claude Code respeta `.gitignore`. El `.gitignore` de la raíz del repositorio ignora `*.log`, así que esta carpeta tiene su propio `.gitignore` que vuelve a incluir los logs. Sin él, el subagente no los encuentra.

## Limitaciones

- **Diálogo de confianza.** Mientras no aceptes el diálogo de confianza, Claude Code ignora los permisos del proyecto. Abre Claude Code una vez en modo interactivo y acéptalo.
- **El agente decide.** En `curado`, las reglas de lectura son instrucciones: el agente normalmente delega en el subagente, pero podría buscar por su cuenta. En `sin-curar`, el agente ya tiene la respuesta en su contexto y suele responder sin buscar nada: es rápido, pero caro.
- **Las cifras cambian** con cada sesión y versión de Claude Code.

## Qué no está verificado

- Las categorías exactas que muestra `/context` ("Memory files", "Messages", "Free space", etc.) se tomaron de la salida real de Claude Code 2.1.311, no de la documentación, que solo nombra "Memory files". Pueden cambiar en otras versiones.
- No se grabó una sesión interactiva; la vista en cuadrícula de `/context` en la terminal se ve distinta de la tabla del modo no interactivo.

## Prueba manual antes de grabar

- [ ] Corre `/context` al iniciar en las dos carpetas y anota "Memory files". Si en `sin-curar` no aparecen los logs, revisa que el diálogo de importaciones (si aparece) esté aprobado.
- [ ] Corre la tarea en `curado` y verifica que se invoca `buscador-de-logs`. Si el agente no delega, agrega al prompt: "usa el subagente buscador-de-logs".
- [ ] Verifica que las dos respuestas apuntan a `src/descuentos.js`.
- [ ] Corre `./scripts/reset.sh` y comprueba con `git status` que no quedan cambios.

## Fuentes

- [Comandos (`/context`)](https://code.claude.com/docs/en/commands)
- [Memoria, CLAUDE.md e importaciones con `@`](https://code.claude.com/docs/en/memory)
- [Subagentes](https://code.claude.com/docs/en/sub-agents)
- [Permisos (reglas `Read`)](https://code.claude.com/docs/en/permissions)
- [Cómo funciona Claude Code](https://code.claude.com/docs/en/how-claude-code-works)
