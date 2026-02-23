#!/usr/bin/env bash
set -euo pipefail

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Error: este directorio no es un repositorio git." >&2
  exit 1
fi

TAG="${1:-}"
CUSTOM_BRANCH="${2:-}"

if [ -z "$TAG" ]; then
  echo "Uso: npm run version:restore -- <tag> [nombre-rama]" >&2
  echo "Ejemplo: npm run version:restore -- v0.1.0 rollback/v0.1.0" >&2
  exit 1
fi

if ! git rev-parse "$TAG" >/dev/null 2>&1; then
  echo "Error: no existe la etiqueta $TAG" >&2
  exit 1
fi

if [ -n "$CUSTOM_BRANCH" ]; then
  BRANCH="$CUSTOM_BRANCH"
else
  SAFE_TAG="${TAG//\//-}"
  BRANCH="rollback/${SAFE_TAG}-$(date +%Y%m%d-%H%M)"
fi

if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
  echo "Error: la rama $BRANCH ya existe." >&2
  exit 1
fi

git switch -c "$BRANCH" "$TAG"

echo "Rama de recuperación creada: $BRANCH"
echo "Estás posicionado en el estado de $TAG"
