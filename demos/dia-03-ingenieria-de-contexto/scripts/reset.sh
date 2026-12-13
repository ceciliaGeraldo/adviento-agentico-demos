#!/usr/bin/env bash
# Deja sin-curar y curado en su estado inicial para volver a grabar.
# Restaura ambas carpetas desde el último commit y borra los archivos nuevos,
# incluida la configuración local que Claude Code crea al aprobar permisos.
set -euo pipefail

DEMO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$DEMO"

git restore --source=HEAD --staged --worktree -- sin-curar curado
git clean -fdqx -- sin-curar curado

echo "sin-curar y curado restaurados al estado inicial."
