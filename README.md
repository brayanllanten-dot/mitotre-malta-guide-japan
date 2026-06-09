# Malta Tourism Japan — MITOTRE

Sitio web de turismo de Malta orientado a visitantes asiáticos (japonés, inglés, chino simplificado y coreano), desarrollado con React + Vite + Tailwind CSS.

---

## Requisitos

| Herramienta | Versión mínima |
|-------------|----------------|
| Node.js     | 20 o superior (probado con v24) |
| pnpm        | 9 o superior   |

> El proyecto usa **pnpm workspaces**. Si quieres ejecutarlo de forma independiente (fuera del monorepo), sigue la sección [Ejecución standalone](#ejecución-standalone-fuera-del-monorepo).

---

## Ejecución dentro del monorepo

Si clonas el repositorio completo:

```bash
# 1. Instalar dependencias (desde la raíz del monorepo)
pnpm install

# 2. Servidor de desarrollo
pnpm --filter @workspace/malta-japan run dev

# 3. Build de producción
pnpm --filter @workspace/malta-japan run build

# 4. Preview del build
pnpm --filter @workspace/malta-japan run serve
```

El sitio quedará disponible en `http://localhost:3000`.

---

## Ejecución standalone (fuera del monorepo)

Si solo quieres ejecutar este paquete de forma independiente:

```bash
cd artifacts/malta-japan

# Instalar dependencias directamente
npm install   # o: pnpm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build generado
npm run serve
```

> **Nota:** Al extraer el paquete del monorepo, deberás convertir las referencias `"catalog:"` del `package.json` a versiones explícitas. Consulta la sección [Dependencias que requieren ajuste](#dependencias-que-requieren-ajuste) más abajo.

---

## Variables de entorno

| Variable    | Requerida | Valor por defecto | Descripción |
|-------------|-----------|-------------------|-------------|
| `PORT`      | No        | `3000`            | Puerto del servidor de desarrollo / preview |
| `BASE_PATH` | No        | `/`               | Ruta base de la app (usado en Replit para path routing) |

Para desarrollo local **no necesitas configurar ninguna variable**; los valores por defecto funcionan directamente.

Ejemplo si quieres cambiarlos:

```bash
PORT=8080 BASE_PATH=/ npm run dev
```

---

## Estructura del proyecto

```
artifacts/malta-japan/
├── public/              # Assets estáticos (imágenes, favicon, sitemap)
│   └── gallery/         # Imágenes de galerías
├── src/
│   ├── components/      # Componentes React (Header, Footer, Hero, Gallery…)
│   │   └── ui/          # shadcn/ui (Radix primitives + Tailwind)
│   ├── lib/
│   │   ├── i18n.ts          # Traducciones del Home y componentes compartidos
│   │   ├── i18n-pages.ts    # Traducciones de las páginas internas
│   │   ├── LanguageContext.tsx  # Proveedor de idioma (JA/EN/ZH/KO)
│   │   └── useSeoMeta.ts    # Hook para actualizar <title> y <meta description>
│   ├── pages/           # Páginas (Home, Tours, Transfers, Guides, Practical)
│   └── main.tsx         # Entry point
├── dist/                # Build de producción (generado con npm run build)
├── vite.config.ts       # Configuración de Vite
├── tailwind.config.ts   # Configuración de Tailwind
└── index.html           # HTML base
```

---

## Stack tecnológico

| Categoría       | Tecnología |
|-----------------|-----------|
| Framework       | React 18 + Vite 7 |
| Estilos         | Tailwind CSS v4 |
| Componentes UI  | shadcn/ui (Radix Primitives) |
| Enrutamiento    | wouter |
| Animaciones     | Framer Motion |
| Mapa interactivo| Leaflet + React Leaflet |
| Iconos          | Lucide React |
| Idiomas         | JA / EN / ZH (Simplified) / KO |

---

## Dependencias que requieren ajuste

Al extraer el paquete del monorepo, las entradas `"catalog:"` en `package.json` deben reemplazarse con versiones explícitas. Aquí están los valores correctos:

| Paquete | Versión |
|---------|---------|
| `vite` | `^7.3.3` |
| `@vitejs/plugin-react` | `^4.5.2` |
| `@tailwindcss/vite` | `^4.0.0` |
| `tailwindcss` | `^4.0.0` |
| `react` / `react-dom` | `^18.3.1` |
| `@types/react` / `@types/react-dom` | `^18.3.5` |
| `@types/node` | `^22.0.0` |
| `framer-motion` | `^12.0.0` |
| `lucide-react` | `^0.469.0` |
| `wouter` | `^3.3.5` |
| `zod` | `^3.24.0` |
| `tailwind-merge` | `^2.6.0` |
| `clsx` | `^2.1.1` |
| `@tanstack/react-query` | `^5.62.0` |

---

## Dependencias exclusivas de Replit

Los siguientes paquetes son específicos de la plataforma Replit y **solo se cargan cuando el código corre en Replit** (se detecta mediante la variable de entorno `REPL_ID`). Nunca se incluyen en el bundle de producción:

| Paquete | Uso |
|---------|-----|
| `@replit/vite-plugin-runtime-error-modal` | Overlay de errores en dev (Replit) |
| `@replit/vite-plugin-cartographer` | Inspector de archivos en Replit |
| `@replit/vite-plugin-dev-banner` | Banner de Replit en dev |

**Fuera de Replit estos paquetes se ignoran automáticamente** — no es necesario instalarlos ni eliminarlos del `package.json`.

---

## Despliegue

El build genera una carpeta `dist/` con archivos estáticos listos para desplegar en cualquier hosting estático:

- **Vercel**: conecta el repositorio, configura `Output Directory = dist` y `Build Command = npm run build`
- **Netlify**: igual que Vercel
- **Servidor propio (nginx/Apache)**: sirve el contenido de `dist/` como raíz del servidor web. Asegúrate de redirigir todas las rutas a `index.html` para que el enrutamiento del lado del cliente (wouter) funcione:

```nginx
# nginx — ejemplo de configuración SPA
location / {
    try_files $uri $uri/ /index.html;
}
```

---

## Páginas disponibles

| Ruta | Contenido |
|------|-----------|
| `/` | Home — Hero, historia, zonas turísticas, galería, mapa, info práctica |
| `/tours` | Tours privados con guía japonófono |
| `/transfers` | Traslados aeropuerto e isla |
| `/guides` | Guía detallada de destinos (Valletta, Mdina, Gozo…) |
| `/practical` | Información práctica (visado, clima, moneda, transporte…) |
