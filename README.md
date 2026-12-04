# Factura por WhatsApp — Landing Page

Factura por WhatsApp dejó de operar. Este sitio (facturaporwhatsapp.com) ahora solo muestra una página de despedida que dirige a [gigstack](https://gigstack.pro), y conserva el aviso de privacidad y los términos y condiciones.

El formulario de captura de leads y el callback OAuth de Meta (`authorize.html`) se eliminaron junto con el backend; siguen en el historial de git.

## Tecnologías

- **TypeScript** (strict mode, ES2022 target)
- **Vite** via `rolldown-vite`
- **Tailwind CSS 4.x** (plugin de Vite, sin PostCSS)
- **Bun** como gestor de paquetes

## Scripts

| Comando | Descripción |
|---|---|
| `bun install` | Instala dependencias |
| `bun run dev` | Servidor de desarrollo con hot reload |
| `bun run build` | Type check + build de producción |
| `bun run preview` | Preview del build de producción |

## Estructura de archivos

```
.
├── index.html          # Página de despedida
├── privacidad.html     # Política de privacidad
├── terminos.html       # Términos y condiciones
├── src/
│   ├── main.ts         # Año del footer
│   └── style.css       # Estilos Tailwind + tema neo-brutalista
├── public/             # Logo, favicons, robots.txt, llms.txt
├── vite.config.ts      # MPA: 3 entradas HTML
└── tsconfig.json
```

## Despliegue

Cada push a `master` construye el sitio y lo publica en GitHub Pages (`.github/workflows/main.yml`), con el dominio `facturaporwhatsapp.com`.
