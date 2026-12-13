#!/usr/bin/env bash
# Deja harness-a y harness-b en su estado inicial para volver a grabar.
# Restaura ambas carpetas desde el último commit y borra los archivos nuevos.
set -euo pipefail

DEMO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$DEMO"

git restore --source=HEAD --staged --worktree -- harness-a harness-b
git clean -fdqx -- harness-a harness-b

echo "harness-a y harness-b restaurados al estado inicial."
