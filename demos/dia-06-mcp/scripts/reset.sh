#!/usr/bin/env bash
# Deja la demo en su estado inicial para volver a grabar.
# Restaura los archivos desde el último commit, borra archivos nuevos y la
# configuración local que Claude Code crea al aprobar permisos. No borra
# node_modules/ para no tener que reinstalar las dependencias.
# Con --aprobacion, además olvida la aprobación del servidor de .mcp.json,
# para que Claude Code vuelva a preguntar si quieres usarlo.
set -euo pipefail

DEMO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$DEMO"

git restore --source=HEAD --staged --worktree -- .
git clean -fdq -e node_modules -- .
rm -f .claude/settings.local.json

if [ "${1:-}" = "--aprobacion" ]; then
  claude mcp reset-project-choices
fi

echo "Demo restaurada al estado inicial."
