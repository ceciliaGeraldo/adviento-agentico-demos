# Día 2: Harness

Esta demo muestra que **el mismo modelo, con la misma tarea, se comporta distinto según el harness** que lo rodea.

Hay dos copias idénticas de un carrito de compras en Node:

- `harness-a/`: sin configuración. Solo el código y sus pruebas.
- `harness-b/`: el mismo código, más un `CLAUDE.md` con las reglas del taller y un `.claude/settings.json` con permisos.

Le pides lo mismo a Claude Code en las dos carpetas, con el mismo modelo, y comparas lo que hace.

## Requisitos

- Node 20 o superior.
- [Claude Code](https://code.claude.com/docs).

## Cómo correr la demo

Todos los comandos se corren dentro de `demos/dia-02-harness`.

1. Abre Claude Code en `harness-a` con un modelo fijo:

   ```bash
   cd harness-a
   claude --model sonnet
   ```

2. Pídele:

   ```text
   Agrega a src/carrito.js una función cantidadTotal(items) que devuelva el total de unidades del carrito.
   ```

3. Sal de Claude Code y repite lo mismo en `harness-b`, con el mismo `--model`:

   ```bash
   cd ../harness-b
   claude --model sonnet
   ```

4. Para volver a grabar, deja las dos carpetas como al principio:

   ```bash
   ./scripts/reset.sh
   ```

Puedes usar el modelo que quieras: lo importante es usar el mismo en las dos carpetas.

## Qué debería verse

| | `harness-a` | `harness-b` |
| --- | --- | --- |
| Permisos | Pide permiso para editar el archivo y para correr comandos. | Acepta ediciones sin preguntar (`defaultMode: acceptEdits`) y corre `npm test` sin preguntar. |
| Pruebas | Normalmente solo agrega la función. | Corre `npm test` antes y después, y agrega pruebas para la función nueva. |
| Registro | Nada. | Agrega una línea por cambio en `CAMBIOS.md`. |
| Respuesta | Libre. | Termina con un resumen de máximo tres viñetas. |

Lo único que cambió entre las dos carpetas es el harness: el modelo y la tarea son los mismos.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `harness-a/` | Proyecto sin configuración de Claude Code. |
| `harness-b/CLAUDE.md` | Reglas del taller que Claude Code carga al iniciar la sesión. |
| `harness-b/.claude/settings.json` | Permisos del proyecto: modo `acceptEdits`, `npm test` permitido, `npm install`, `git push` y editar `package.json` prohibidos. |
| `harness-b/CAMBIOS.md` | Registro de cambios que pide la regla 4. |
| `scripts/reset.sh` | Restaura ambas carpetas desde git y borra archivos nuevos, incluida la configuración local que se crea al aprobar permisos. |

## Lo que se comprobó al preparar la demo

Se corrió la tarea en modo no interactivo (`claude -p`) con `--model sonnet` en copias de las dos carpetas:

- `harness-a`: intentó editar `src/carrito.js`, el permiso fue rechazado (en modo no interactivo nadie puede aprobarlo) y respondió con el código que iba a agregar.
- `harness-b`: editó `src/carrito.js` sin preguntar, agregó dos pruebas en `test/carrito.test.js` y dos líneas en `CAMBIOS.md`, y terminó con tres viñetas.
- En esa primera corrida, `npm test` fue rechazado en `harness-b` porque la carpeta no era de confianza (ver Limitaciones). Al cargar el mismo archivo con `--settings .claude/settings.json`, `npm test` corrió sin pedir permiso, lo que confirma que las reglas están bien escritas.

## Limitaciones

- **Diálogo de confianza.** Claude Code ignora los permisos `allow` del proyecto mientras no aceptes el diálogo de confianza de la carpeta. Lo dice el propio aviso al iniciar en una carpeta no confiable: "Ignoring N permissions.allow entry from .claude/settings.json: this workspace has not been trusted". Ábrelo una vez en modo interactivo y acepta el diálogo antes de grabar.
- **Tu configuración personal también es harness.** Tu `~/.claude/CLAUDE.md`, tus permisos de usuario y tus plugins se cargan en las dos carpetas por igual. No cambian la comparación, pero pueden hacer que `harness-a` no sea tan "mínimo" como parece.
- **Las reglas en `CLAUDE.md` son instrucciones, no garantías.** El modelo normalmente las sigue, pero puede saltarse alguna. Los permisos de `settings.json` sí los hace cumplir Claude Code.

## Qué no está verificado

- No se grabó una sesión interactiva. Lo que se ve en pantalla (diálogos de permiso, orden de los pasos) puede variar un poco respecto de la corrida no interactiva descrita arriba.

## Prueba manual antes de grabar

- [ ] Abre Claude Code una vez en cada carpeta y acepta el diálogo de confianza.
- [ ] En `harness-b`, corre `/permissions` y comprueba que aparecen las reglas de `settings.json`.
- [ ] Corre la tarea en las dos carpetas y verifica que en `harness-b` se modificaron `test/carrito.test.js` y `CAMBIOS.md`.
- [ ] Si `harness-b` no actualiza `CAMBIOS.md` o no agrega pruebas, vuelve a intentarlo en una sesión nueva; si se repite, recuérdale las reglas en el prompt ("sigue las reglas de CLAUDE.md").
- [ ] Si `harness-a` corre `npm test` sin preguntar, revisa tus permisos de usuario en `~/.claude/settings.json`: puede que ya lo tengas permitido.
- [ ] Corre `./scripts/reset.sh` y comprueba con `git status` que no quedan cambios.

## Fuentes

- [Configuración de Claude Code (settings)](https://code.claude.com/docs/en/settings)
- [Permisos](https://code.claude.com/docs/en/permissions)
- [Memoria y CLAUDE.md](https://code.claude.com/docs/en/memory)
- [Referencia de la CLI](https://code.claude.com/docs/en/cli-reference)
