# Día 4: Ventana de contexto

Esta demo muestra cómo **la salida de los comandos llena la ventana de contexto** y cómo **`/compact` la libera** resumiendo la conversación.

El proyecto simula una compilación por módulos. `scripts/build.sh <modulo>` imprime unas 400 líneas (unos 28.000 caracteres) por módulo, con algunas advertencias escondidas. Al compilar los cinco módulos, la conversación crece mucho. Luego compactas y comparas.

## Requisitos

- [Claude Code](https://code.claude.com/docs).
- Bash (macOS o Linux).

## Cómo correr la demo

Todos los comandos se corren dentro de `demos/dia-04-ventana-de-contexto`, en una sesión nueva de Claude Code.

1. Abre Claude Code:

   ```bash
   claude --model sonnet
   ```

2. Llena la ventana:

   ```text
   Corre ./scripts/build.sh con cada módulo del 1 al 5, en comandos separados y sin filtrar la salida. Después dime cuántas advertencias tuvo cada módulo.
   ```

3. Mira el contexto, compacta y vuelve a mirar:

   ```text
   /context
   /compact
   /context
   ```

4. Comprueba qué se conservó:

   ```text
   ¿Cuántas advertencias tuvo el módulo 2 y en qué archivos? Responde sin volver a correr nada.
   ```

5. Para volver a grabar, corre `./scripts/reset.sh` y abre una sesión nueva (o usa `/clear`).

## Qué debería verse

- Después del paso 2, `/context` muestra la categoría "Messages" con decenas de miles de tokens.
- Después de `/compact`, "Messages" baja mucho: la conversación se reemplazó por un resumen.
- La pregunta del paso 4 se responde bien (7 advertencias en el módulo 2), porque el `CLAUDE.md` tiene una sección "Compact instructions" que pide conservar esa tabla.

Valores correctos, por si quieres comprobarlos en pantalla: módulo 1, 3 advertencias; módulo 2, 7; módulo 3, 2; módulo 4, 5; módulo 5, 4. En total, 21.

## Lo que se comprobó al preparar la demo

Con `claude -p` y `--model sonnet`, encadenando la misma sesión con `--continue`:

| | Total | Messages |
| --- | --- | --- |
| Después de compilar los 5 módulos | 103,4k tokens | 88,2k tokens |
| Después de `/compact` | 33,1k tokens | 18k tokens |

Después de compactar, el agente respondió bien cuántas advertencias tuvo el módulo 2. También respondió un detalle que no estaba en el resumen (el tiempo de un archivo concreto) citando la "transcripción original". Es decir, en esa versión Claude Code pudo recuperar detalles de la sesión aunque ya no estuvieran en el contexto. No lo uses como ejemplo de "detalle perdido".

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `scripts/build.sh` | Simula la compilación de un módulo. Es determinista: siempre produce la misma salida. |
| `CLAUDE.md` | Explica el proyecto e incluye "Compact instructions": qué conservar al compactar. |
| `.claude/settings.json` | Permite `./scripts/build.sh` sin pedir permiso. |
| `scripts/reset.sh` | Deshace cambios accidentales y borra la configuración local. La conversación no vive en esta carpeta. |

## Por qué ~28.000 caracteres por módulo

Claude Code devuelve al modelo la salida de un comando exitoso completa hasta unos 30.000 caracteres. Si la salida es más larga, la guarda en un archivo y le pasa al modelo solo una vista previa. Por eso cada módulo queda justo bajo ese límite: así la salida entra entera a la conversación. Si quieres llenar más la ventana, agrega más módulos o repite el paso 2.

## Limitaciones

- **La ventana depende del modelo.** Con una ventana de 1M de tokens, 100k es solo un 10 %. La diferencia antes y después de `/compact` se ve igual en "Messages", pero el porcentaje total será pequeño.
- **El agente puede filtrar la salida** (por ejemplo, con `grep`) para ahorrar contexto. El prompt le pide no hacerlo; si lo hace igual, la ventana se llena menos.
- **Compactación automática.** Claude Code compacta solo cuando se acerca al límite. En esta demo no se llega a ese punto; se usa `/compact` a mano.
- **Diálogo de confianza.** Mientras no lo aceptes, Claude Code ignora el permiso de `settings.json` y te pedirá aprobar cada `build.sh`.

## Qué no está verificado

- El umbral exacto en que se dispara la compactación automática no aparece en la documentación revisada.
- Las categorías de `/context` se tomaron de la salida real de Claude Code 2.1.311; la documentación solo describe el comando en general.
- Que `/context` y `/compact` funcionen en modo no interactivo no está documentado; funcionó en la versión 2.1.311 al preparar la demo. En el video se usan en modo interactivo, que es lo documentado.

## Prueba manual antes de grabar

- [ ] Acepta el diálogo de confianza y comprueba que `build.sh` corre sin pedir permiso.
- [ ] Verifica que el agente corre los cinco módulos sin filtrar la salida. Si filtra, repite el pedido insistiendo en "sin filtrar la salida".
- [ ] Anota "Messages" en `/context` antes y después de `/compact`.
- [ ] Verifica que después de compactar responde 7 advertencias para el módulo 2. Si no, prueba `/compact conserva la tabla de advertencias por módulo`.
- [ ] Corre `./scripts/reset.sh` y abre una sesión nueva antes de cada toma.

## Fuentes

- [Comandos (`/context`, `/compact`, `/clear`)](https://code.claude.com/docs/en/commands)
- [Cómo funciona Claude Code (compactación e instrucciones de compactación)](https://code.claude.com/docs/en/how-claude-code-works)
- [Costos ("Compact instructions" en CLAUDE.md)](https://code.claude.com/docs/en/costs)
- [Referencia de herramientas (límites de salida de Bash)](https://code.claude.com/docs/en/tools-reference)
- [Variables de entorno (`BASH_MAX_OUTPUT_LENGTH`)](https://code.claude.com/docs/en/env-vars)
- [Permisos](https://code.claude.com/docs/en/permissions)
