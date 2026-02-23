#!/usr/bin/env bash
set -euo pipefail

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Error: este directorio no es un repositorio git." >&2
  exit 1
fi

VERSION_RAW="${1:-}"
MESSAGE="${2:-Snapshot de versión}"

if [ -z "$VERSION_RAW" ]; then
  echo "Uso: npm run version:create -- <version> [mensaje]" >&2
  echo "Ejemplo: npm run version:create -- 0.2.0 \"Nueva home con logo\"" >&2
  exit 1
fi

if git status --porcelain | grep -q .; then
  echo "Error: hay cambios sin commit. Haz commit antes de crear una versión." >&2
  exit 1
fi

if [[ "$VERSION_RAW" =~ ^v ]]; then
  TAG="$VERSION_RAW"
else
  TAG="v$VERSION_RAW"
fi

if git rev-parse "$TAG" >/dev/null 2>&1; then
  echo "Error: la etiqueta $TAG ya existe." >&2
  exit 1
fi

git tag -a "$TAG" -m "$MESSAGE"

echo "Versión creada: $TAG"
echo "Haz push con: git push origin $TAG"
