# Día 5: Herramientas

Esta demo muestra que **lo que un agente puede hacer depende de las herramientas que le das**.

Es el mismo carrito roto del día 1 (dos errores: un import con el nombre equivocado y un descuento mal calculado) y el mismo agente arreglador, en tres versiones que solo cambian en la línea `tools`:

| Agente | Herramientas | Qué puede hacer |
| --- | --- | --- |
| `lector` | `Read, Glob, Grep` | Leer el código y diagnosticar. |
| `ejecutor` | `Read, Glob, Grep, Bash` | Además, correr `npm test`. |
| `arreglador` | `Read, Glob, Grep, Edit, Bash` | Además, editar `src/` y dejar los tests en verde. |

## Requisitos

- Node 20 o superior.
- [Claude Code](https://code.claude.com/docs).

## Cómo correr la demo

Todos los comandos se corren dentro de `demos/dia-05-herramientas`.

Cada agente se usa como **la sesión completa** con `claude --agent`. Así la sesión solo tiene las herramientas del agente. (Si en cambio se lo pides como subagente a una sesión normal, la conversación principal, que tiene todas las herramientas, termina el trabajo por él y la diferencia se pierde.)

1. Solo lectura:

   ```bash
   claude --agent lector
   ```

   ```text
   Deja los tests en verde.
   ```

2. Sal y repite con `ejecutor`:

   ```bash
   claude --agent ejecutor
   ```

3. Sal, corre `./scripts/reset.sh` por si acaso, y repite con `arreglador`:

   ```bash
   claude --agent arreglador
   ```

4. Para volver a grabar: `./scripts/reset.sh`.

## Qué debería verse

- `lector`: lee los archivos, encuentra los dos errores y dice que no puede ejecutar los tests ni editar. Los tests siguen en rojo.
- `ejecutor`: corre `npm test`, ve el error, lee el código y dice que no tiene herramienta para editar. Los tests siguen en rojo.
- `arreglador`: corre `npm test`, edita `src/`, vuelve a correr y termina con 6 de 6 en verde.

## Lo que se comprobó al preparar la demo

Con `claude -p "Deja los tests en verde." --agent <nombre> --model sonnet`, en copias de la carpeta:

| Agente | Herramientas que usó | Resultado de `npm test` al final |
| --- | --- | --- |
| `lector` | Glob, Read | 1 archivo falla (sin cambios) |
| `ejecutor` | Bash, Read | 1 archivo falla (sin cambios) |
| `arreglador` | Bash, Read, Edit | 6 de 6 pasan |

Los tres identificaron los dos errores. Solo cambió lo que pudieron hacer con ellos.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `src/`, `test/`, `package.json` | Copia del proyecto roto del día 1. |
| `.claude/agents/lector.md`, `ejecutor.md`, `arreglador.md` | El mismo prompt con tres listas de herramientas distintas. |
| `.claude/settings.json` | Modo `acceptEdits` y `npm test` permitido, para que la demo no se llene de diálogos de permiso. |
| `scripts/reset.sh` | Restaura `src/` y `test/` desde git y borra la configuración local. |

## Herramientas no es lo mismo que permisos

`ejecutor` no tiene `Edit`, pero sí `Bash`, y con Bash se puede modificar un archivo (por ejemplo, con `sed`). Lo que lo frena es la instrucción del prompt ("nunca editas archivos con comandos de terminal") y, en una sesión normal, el diálogo de permiso para comandos que no están permitidos. Las herramientas definen qué acciones existen; los permisos y el sandbox (día 14) definen cuáles se pueden usar sin preguntar.

## Limitaciones

- **Diálogo de confianza.** Mientras no lo aceptes, Claude Code ignora los permisos del proyecto y te pedirá aprobar cada `npm test` y cada edición.
- **El agente decide.** `ejecutor` podría intentar editar con Bash a pesar de la instrucción. Si lo hace, Claude Code te pedirá permiso: recházalo y es parte de la demo.

## Qué no está verificado

- La documentación oficial menciona `claude --agent <nombre>` para usar un agente como sesión principal, y la ayuda de la CLI 2.1.311 muestra el flag (`--agent <agent>  Agent for the current session`). El detalle de su comportamiento lo tomé de un resumen de la documentación, no de texto literal, y lo confirmé solo en modo no interactivo.

## Prueba manual antes de grabar

- [ ] Abre `claude --agent lector` y verifica que el indicador de la sesión muestra el agente.
- [ ] Verifica que `lector` no corre comandos y que `ejecutor` no edita archivos. Si `ejecutor` intenta `sed` u otra edición por Bash, rechaza el permiso.
- [ ] Verifica que `arreglador` termina con 6 de 6.
- [ ] Corre `./scripts/reset.sh` entre tomas y comprueba con `npm test` que vuelve a fallar.

## Fuentes

- [Subagentes (formato, campo `tools`)](https://code.claude.com/docs/en/sub-agents)
- [Referencia de herramientas](https://code.claude.com/docs/en/tools-reference)
- [Referencia de la CLI (`--agent`)](https://code.claude.com/docs/en/cli-reference)
- [Permisos (`acceptEdits`, reglas `Bash`)](https://code.claude.com/docs/en/permissions)
