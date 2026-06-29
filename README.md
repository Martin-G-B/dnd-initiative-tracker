# D&D Initiative Tracker

Tracker de iniciativa para partidas de Dungeons & Dragons. Construido con React, TypeScript y Tailwind CSS.

## Requisitos

- [Node.js](https://nodejs.org/) 18+
- Cuenta en [Supabase](https://supabase.com/) (base de datos)
- Cuenta en [Vercel](https://vercel.com/) (hosting)

## Instalación

```bash
npm install
cp .env.example .env
# Edita .env con tus credenciales de Supabase
npm start
```

## Estructura

```
src/
├── components/
│   └── CombatantCard.tsx   # Tarjeta de combatiente (nombre, iniciativa, HP)
├── lib/
│   └── supabase.ts         # Cliente Supabase + mapeo de tipos
├── types/
│   └── combatant.ts        # Interfaz Combatant
├── App.tsx
└── index.tsx
```

## Supabase

1. Crea un proyecto en Supabase.
2. Ejecuta `supabase/schema.sql` en el SQL Editor.
3. Copia la URL y la anon key a tu archivo `.env`.

## Deploy en Vercel

1. Sube el repo a GitHub.
2. Importa el proyecto en Vercel.
3. Añade las variables de entorno `REACT_APP_SUPABASE_URL` y `REACT_APP_SUPABASE_ANON_KEY`.
4. Vercel detectará Create React App y usará `npm run build` automáticamente.
