#!/usr/bin/env bash
# Deja la demo en su estado roto original para volver a grabarla.
# Restaura src/ y test/ desde el último commit y borra archivos nuevos en esas carpetas.
set -euo pipefail

DEMO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$DEMO"

git restore --source=HEAD --staged --worktree -- src test
git clean -fdq -- src test

echo "Demo restaurada al estado roto. Corre 'npm test' para ver el error."
