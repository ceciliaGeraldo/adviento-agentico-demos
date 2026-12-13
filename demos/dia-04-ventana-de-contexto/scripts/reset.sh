#!/usr/bin/env bash
# Deja la demo en su estado inicial para volver a grabar.
# Los archivos de la demo no cambian al correrla; esto deshace cualquier cambio
# accidental y borra la configuración local creada al aprobar permisos.
# La conversación no vive en esta carpeta: para empezar de cero, abre una sesión
# nueva de Claude Code (o usa /clear dentro de la sesión).
set -euo pipefail

DEMO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$DEMO"

git restore --source=HEAD --staged --worktree -- .
git clean -fdqx -- .

echo "Demo restaurada. Abre una sesión nueva de Claude Code para empezar con el contexto vacío."
