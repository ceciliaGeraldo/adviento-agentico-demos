# Adviento Agéntico: demos

Demos en español de los 24 conceptos de ingeniería agéntica de **Adviento Agéntico**, un calendario de adviento que se publica durante diciembre de 2026 en [adviento.cecy.cl](https://adviento.cecy.cl), con un video corto por día.

Cada día tiene su propia carpeta dentro de `demos/` con todo lo necesario para reproducir lo que se ve en el video: código, instrucciones y, cuando corresponde, la configuración de los agentes. La idea es que este repositorio sirva como material de referencia una vez terminado el calendario.

## Cómo usar las demos

1. Clona el repositorio:

   ```bash
   git clone https://github.com/ceciliaGeraldo/adviento-agentico-demos.git
   cd adviento-agentico-demos
   ```

2. Entra a la carpeta del día que te interese, por ejemplo `cd demos/dia-01-agente`.
3. Sigue el `README.md` de esa carpeta. Cada demo explica sus requisitos (por ejemplo, la versión de Node o si necesitas [Claude Code](https://code.claude.com/docs)) y los pasos para reproducirla.

Las demos no comparten dependencias entre sí: cada carpeta funciona por separado.

## Los 24 conceptos

| Día | Concepto | Estado | Carpeta |
| --- | --- | --- | --- |
| 1 | Agente | Demo lista | [`demos/dia-01-agente/`](demos/dia-01-agente/) |
| 2 | Harness | Demo lista | [`demos/dia-02-harness/`](demos/dia-02-harness/) |
| 3 | Ingeniería de contexto | Demo lista | [`demos/dia-03-ingenieria-de-contexto/`](demos/dia-03-ingenieria-de-contexto/) |
| 4 | Ventana de contexto | Demo lista | [`demos/dia-04-ventana-de-contexto/`](demos/dia-04-ventana-de-contexto/) |
| 5 | Herramientas | Demo lista | [`demos/dia-05-herramientas/`](demos/dia-05-herramientas/) |
| 6 | MCP | Demo lista | [`demos/dia-06-mcp/`](demos/dia-06-mcp/) |
| 7 | Skills | Próximamente | `demos/dia-07-skills/` |
| 8 | A2A | Próximamente | `demos/dia-08-a2a/` |
| 9 | Subagentes | Próximamente | `demos/dia-09-subagentes/` |
| 10 | Workflow vs agente | Próximamente | `demos/dia-10-workflow-vs-agente/` |
| 11 | Memoria entre sesiones | Próximamente | `demos/dia-11-memoria-entre-sesiones/` |
| 12 | Generador y evaluador | Próximamente | `demos/dia-12-generador-y-evaluador/` |
| 13 | Plugins de agentes | Próximamente | `demos/dia-13-plugins-de-agentes/` |
| 14 | Sandbox y permisos | Próximamente | `demos/dia-14-sandbox-y-permisos/` |
| 15 | Evals del harness | Próximamente | `demos/dia-15-evals-del-harness/` |
| 16 | Telemetría | Próximamente | `demos/dia-16-telemetria/` |
| 17 | Feedback flywheel | Próximamente | `demos/dia-17-feedback-flywheel/` |
| 18 | Harness que se mejora solo | Próximamente | `demos/dia-18-harness-que-se-mejora-solo/` |
| 19 | Shadow IT con IA | Próximamente | `demos/dia-19-shadow-it-con-ia/` |
| 20 | Harness empresarial | Próximamente | `demos/dia-20-harness-empresarial/` |
| 21 | El harness es un producto | Próximamente | `demos/dia-21-el-harness-es-un-producto/` |
| 22 | Identidad del agente | Próximamente | `demos/dia-22-identidad-del-agente/` |
| 23 | Radio de impacto | Próximamente | `demos/dia-23-radio-de-impacto/` |
| 24 | Deuda de configuración | Próximamente | `demos/dia-24-deuda-de-configuracion/` |

Las carpetas marcadas como "Próximamente" aún no existen; se agregan a medida que se publica cada día.

## Hoja de ruta

Lo que mostrará cada demo. Los días 1 a 18 son demos ejecutables con agentes; los días 19 a 24 son artefactos livianos (scripts, plantillas y documentos).

### Nivel 1: demo ejecutable

1. **Agente**: pegarle un error a un chatbot contra darle el objetivo a un agente que itera hasta dejar los tests en verde.
2. **Harness**: la misma tarea y el mismo modelo con dos configuraciones (una mínima y otra con CLAUDE.md, permisos y reglas); cambia el comportamiento sin cambiar el modelo.
3. **Ingeniería de contexto**: un repo con ruido; con `/context` se compara cargarlo todo contra curar qué entra (reglas de lectura, notas, subagente de búsqueda).
4. **Ventana de contexto**: llenar la ventana con salida larga de comandos y liberarla con `/compact`; antes y después.
5. **Herramientas**: el agente arreglador con distintos conjuntos de herramientas; qué puede y qué no puede hacer con cada uno.
6. **MCP**: un servidor MCP mínimo por stdio con dos herramientas, conectado con `.mcp.json`; Claude Code responde algo que no sabría sin él.
7. **Skills**: una skill con `SKILL.md` y un script que Claude carga solo cuando la tarea lo necesita.
8. **A2A**: dos agentes que se comunican por el protocolo A2A.
9. **Subagentes**: una investigación delegada a un subagente con su propio contexto; el agente principal mantiene su contexto pequeño.
10. **Workflow vs agente**: la misma tarea como pipeline de pasos fijos y como agente; cuándo gana cada uno.
11. **Memoria entre sesiones**: una tarea que dura dos sesiones y se retoma con un archivo de progreso.
12. **Generador y evaluador**: un agente hace el trabajo y otro lo evalúa con una rúbrica, en ciclo.
13. **Plugins de agentes**: empaquetar los agentes, la skill y el servidor MCP de las demos anteriores en un plugin instalable.
14. **Sandbox y permisos**: reglas allow/deny y sandbox; menos solicitudes de permiso.
15. **Evals del harness**: una suite pequeña de tareas con puntaje y un script que compara dos versiones del harness.
16. **Telemetría**: hooks que registran cada llamada a herramienta en un JSONL con la versión del harness, y un script que resume qué pasó.
17. **Feedback flywheel**: un script que lee la telemetría y los fallos de las evals y genera un reporte de qué mejorar.
18. **Harness que se mejora solo**: un agente propone cambios al harness como diff, que solo se aceptan si pasan las evals y con aprobación humana; incluye rollback.

### Nivel 2: artefacto liviano

19. **Shadow IT con IA**: un script que inventaría configuraciones de agentes no oficiales en un repo y genera un reporte.
20. **Harness empresarial**: una plantilla de "camino dorado" con ejemplo de configuración gestionada y política de enrutamiento de modelos.
21. **El harness es un producto**: una plantilla con dueño, changelog, versión y evals, aplicada a este mismo repo.
22. **Identidad del agente**: un ejemplo de permisos con alcance mínimo y la evidencia que deja, sin credenciales reales.
23. **Radio de impacto**: una carpeta de "producción" simulada y dos configuraciones; qué puede tocar el agente en cada una.
24. **Deuda de configuración**: una carpeta `.claude/` desordenada contra una ordenada, y un linter simple que detecta archivos sin dueño ni documentación.

## Licencia

[MIT](LICENSE)
