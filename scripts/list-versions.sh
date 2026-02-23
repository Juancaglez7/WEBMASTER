#!/usr/bin/env bash
set -euo pipefail

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Error: este directorio no es un repositorio git." >&2
  exit 1
fi

echo "Versiones disponibles (tags):"
git for-each-ref refs/tags \
  --sort=-creatordate \
  --format='- %(refname:short) | %(creatordate:short) | %(subject)'
