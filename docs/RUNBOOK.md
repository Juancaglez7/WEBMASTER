# Runbook

## Requisitos

- Node.js 20+
- npm 10+

## Arranque local

```bash
npm install
npm run dev -- --hostname localhost --port 3001
```

Abrir: `http://localhost:3001`

## Build de producción

```bash
npm run build
npm run start
```

## Variables de entorno

Crear `.env.local`:

```env
WHATSAPP_NUMBER="34XXXXXXXXX"
```

## Operaciones frecuentes

### Cambiar número de WhatsApp

1. Editar `.env.local`.
2. Reiniciar servidor dev.

### Editar calendario y docentes

- `data/modules.ts`
- `data/speakers.ts`

### Añadir dossier real

1. Subir archivo a `public/dossier.pdf`.
2. Cambiar estado del botón en `app/page.tsx`.

## Checklist previo a despliegue

1. `npm run build` sin errores.
2. Revisar enlaces WhatsApp y texto prefijado.
3. Verificar responsive en móvil (hero, nav, botón flotante).
4. Validar que precio/horarios muestren "Consultar por WhatsApp".
