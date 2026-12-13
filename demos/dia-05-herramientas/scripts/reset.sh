#!/usr/bin/env bash
# Deja la demo en su estado roto original para volver a grabarla.
# Restaura src/ y test/ desde el último commit, borra archivos nuevos en esas carpetas
# y borra la configuración local que Claude Code crea al aprobar permisos.
set -euo pipefail

DEMO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$DEMO"

git restore --source=HEAD --staged --worktree -- src test
git clean -fdq -- src test
git clean -fdqx -- .claude

echo "Demo restaurada al estado roto. Corre 'npm test' para ver el error."
