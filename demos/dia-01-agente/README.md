# Día 1: Agente

Esta demo muestra la diferencia entre **pegarle un error a un chatbot** y **darle un objetivo a un agente**.

El proyecto es un carrito de compras mínimo en Node, sin dependencias, con las pruebas en rojo. Tiene dos errores, y el segundo solo aparece después de arreglar el primero:

- Un chatbot ve el error que le pegas, propone un arreglo y ahí termina. Aplicas el arreglo, corres las pruebas y siguen en rojo, ahora por otro motivo. Te toca volver a copiar y pegar.
- Un agente recibe el objetivo ("deja los tests en verde"), corre las pruebas, arregla, vuelve a correrlas, descubre el segundo error, lo arregla y no se detiene hasta cumplir el objetivo. Además, trabaja dentro de límites que tú defines.

## Requisitos

- Node 20 o superior.
- [Claude Code](https://code.claude.com/docs) para la segunda parte.
- Cualquier chatbot para la primera parte.

## Cómo correr la demo

Todos los comandos se corren dentro de esta carpeta (`demos/dia-01-agente`).

### 0. Comprueba que las pruebas están en rojo

```bash
npm test
```

Debe fallar. La salida es la misma que está guardada en [`ERROR.txt`](ERROR.txt) (en ese archivo la ruta absoluta se reemplazó por `/ruta/a/adviento-agentico-demos`).

### 1. El chatbot

1. Abre un chat nuevo en cualquier chatbot.
2. Pega el contenido de [`ERROR.txt`](ERROR.txt) y pregunta cómo arreglarlo.
3. Aplica a mano el arreglo que te sugiera y corre `npm test` otra vez.
4. Las pruebas siguen en rojo, ahora por un error distinto que antes no se veía.

Antes de seguir, deja la demo como estaba:

```bash
./scripts/reset.sh
```

### 2. El agente en Claude Code

1. Abre Claude Code en esta carpeta:

   ```bash
   claude
   ```

2. Dale el objetivo y pídele que use el agente del proyecto:

   ```text
   Usa el agente arreglador para dejar los tests en verde. Cuando termine, pásale su resumen al agente revisor.
   ```

   También puedes mencionarlo con `@` y elegir `arreglador` en la lista.

3. Observa el ciclo: corre las pruebas, lee el error, edita `src/`, vuelve a correr, encuentra el segundo error, lo arregla y confirma que todo pasa. Claude Code te pedirá permiso antes de editar archivos o correr comandos, salvo que ya los hayas autorizado.
4. Al final, el revisor comprueba que no se tocaron los tests y da su veredicto.

Para volver a grabar, corre `./scripts/reset.sh` y empieza de nuevo.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `src/carrito.js`, `src/descuento.js` | El carrito con los dos errores plantados. |
| `test/carrito.test.js` | Las pruebas que definen el comportamiento esperado. |
| `ERROR.txt` | La salida de `npm test` en el estado roto, lista para pegar en un chat. |
| `.claude/agents/arreglador.md` | Define al agente que arregla los tests. |
| `.claude/agents/revisor.md` | Define al agente que revisa el trabajo del arreglador. |
| `scripts/reset.sh` | Restaura `src/` y `test/` desde git para dejar la demo rota otra vez. |

### Qué define cada archivo del agente

Un archivo de agente de Claude Code es Markdown con un encabezado YAML (frontmatter). El encabezado configura al agente y el cuerpo es su prompt de sistema, escrito en prosa.

**`arreglador.md`**

- `name` y `description`: cómo se llama y cuándo conviene usarlo. Claude Code lee la descripción para decidir cuándo delegarle una tarea.
- `tools`: las herramientas que tiene disponibles. Solo `Read`, `Glob` y `Grep` para leer, `Edit` para editar y `Bash` para correr comandos. No tiene `Write`, así que no puede crear archivos nuevos.
- Cuerpo, en cuatro partes:
  - **Rol**: es el arreglador de tests del taller y su trabajo es dejar los tests en verde.
  - **Potestades**: leer el código, correr los tests y editar archivos de `src/`.
  - **Límites**: nunca toca los tests ni instala dependencias; si el arreglo exige una decisión de diseño, se detiene y pregunta.
  - **Interacción**: al terminar, escribe un resumen para el revisor.

**`revisor.md`**

- Un agente corto y de solo lectura: no tiene `Edit` ni `Write`. Usa la terminal solo para `git status`, `git diff` y `npm test`.
- Recibe el resumen del arreglador, comprueba que los cambios estén solo en `src/` y responde "Aprobado" o "Rechazado".

El traspaso entre los dos pasa por la conversación principal: el arreglador devuelve su resumen y Claude Code se lo entrega al revisor.

Ojo: los límites escritos en prosa son instrucciones, no barreras. El modelo los sigue, pero nada técnico le impide editar `test/` si se equivoca. Las restricciones que sí se hacen cumplir (permisos, sandbox) son tema del día 14.

## El archivo no es el agente

El `.md` define **quién es** el agente: su rol, lo que puede hacer, sus límites y con quién habla. Pero un archivo de texto no hace nada por sí solo. Se vuelve agente cuando un **harness**, en este caso Claude Code, lo ejecuta: le da herramientas reales (leer, editar, correr comandos), le muestra el resultado de cada acción y lo deja iterar hasta cumplir el objetivo. Ese es el tema del día 2.
