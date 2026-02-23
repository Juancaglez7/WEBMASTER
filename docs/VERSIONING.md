# Versionado y Rollback

## Objetivo

Guardar snapshots funcionales de cada iteración para volver atrás rápido si algo se rompe.

## Estrategia

- `main`: rama estable.
- Tag semántico por versión estable: `v0.1.0`, `v0.2.0`, etc.
- Cada versión estable debe tener:
  1. `npm run build` en verde
  2. commit en `main`
  3. tag anotado
  4. tag enviado a GitHub

## Comandos del proyecto

### Ver versiones guardadas

```bash
npm run version:list
```

### Crear una versión

```bash
npm run version:create -- 0.2.0 "Home nueva + mejoras de conversión"
git push origin main --tags
```

Notas:
- Puedes pasar `v0.2.0` o `0.2.0`.
- El script exige árbol limpio (sin cambios pendientes).

### Recuperar una versión anterior sin romper `main`

```bash
npm run version:restore -- v0.1.0
```

Esto crea una rama `rollback/...` en el estado exacto de esa versión.

Si quieres nombre manual:

```bash
npm run version:restore -- v0.1.0 rollback/v0.1.0
```

## Flujo recomendado por iteración

1. Desarrollar cambios en una rama de trabajo.
2. Validar (`npm run build`).
3. Merge a `main`.
4. Crear tag de versión estable.
5. `git push origin main --tags`.
6. Deploy en Vercel.

## Reversión en producción (rápida)

Si una iteración falla:

1. Recupera versión previa en rama de rollback.
2. Verifica local.
3. Haz merge/cherry-pick de esa versión estable a `main`.
4. Redeploy en Vercel.
