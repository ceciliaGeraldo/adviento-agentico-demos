#!/usr/bin/env bash
# Simula la compilación de un módulo con una salida muy larga (unas 400 líneas).
# Es determinista: cada módulo siempre produce la misma salida y el mismo
# número de advertencias. Uso: ./scripts/build.sh <modulo del 1 al 5>
set -euo pipefail

modulo="${1:-}"
case "$modulo" in
  1) advertencias=3 ;;
  2) advertencias=7 ;;
  3) advertencias=2 ;;
  4) advertencias=5 ;;
  5) advertencias=4 ;;
  *) echo "Uso: ./scripts/build.sh <modulo del 1 al 5>" >&2; exit 1 ;;
esac

archivos=400
cada=$((archivos / (advertencias + 1)))
emitidas=0

echo "== Compilando modulo-$modulo ($archivos archivos) =="
for i in $(seq 1 "$archivos"); do
  printf '[modulo-%s] compilando src/modulo-%s/componente_%04d.js ... ok (%d ms)\n' \
    "$modulo" "$modulo" "$i" $(( (i * 37 + modulo * 11) % 90 + 10 ))
  if [ "$emitidas" -lt "$advertencias" ] && [ $((i % cada)) -eq 0 ]; then
    emitidas=$((emitidas + 1))
    printf '[modulo-%s] ADVERTENCIA src/modulo-%s/componente_%04d.js: variable declarada y no usada\n' \
      "$modulo" "$modulo" "$i"
  fi
done
echo "== modulo-$modulo terminado: $archivos archivos, $emitidas advertencias =="
