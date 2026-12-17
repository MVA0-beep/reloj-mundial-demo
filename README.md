# Reloj mundial

Relojes analógicos y digitales de Nueva York, París y Seúl (Corea del Sur), con Next.js, React, TypeScript y Tailwind CSS.

La hora se actualiza cada segundo en el navegador. Las zonas IANA America/New_York, Europe/Paris y Asia/Seoul ajustan automáticamente el horario de verano. La hora depende del reloj del dispositivo. El indicador día/noche usa el intervalo 06:00–20:00, no datos astronómicos.

## Desarrollo

Usa Node.js 24 y npm:

```bash
npm ci
npm run dev
```

Abre http://localhost:3000. Rama de trabajo: `codex/reloj-mundial`.

```bash
npm run lint
npm run build
```

La compilación genera el sitio estático en `out/`. Las fuentes de Google se descargan durante la compilación, por lo que requiere Internet. `next start` no sirve esta exportación estática; usa `npm run dev` para desarrollo y publica `out/` en producción.

## Cloudflare Pages con GitHub

1. Sube la rama de trabajo a GitHub y abre un pull request hacia `main`.
2. En Cloudflare, abre **Workers & Pages → Create application → Pages → Import an existing Git repository** y conecta `MVA0-beep/reloj-mundial-demo`.
3. Configura el proyecto:

| Campo | Valor |
| --- | --- |
| Framework preset | Next.js (Static HTML Export) |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `out` |
| Root directory | Raíz del repositorio |
| Variable NODE_VERSION | `24` |

4. Habilita vistas previas para `codex/reloj-mundial`. Integra el pull request cuando quieras publicar los cambios en producción.

No necesita API keys, base de datos, Workers ni un adaptador de Next.js: `output: "export"` ya está configurado.

La conexión a GitHub se autoriza desde tu cuenta de Cloudflare. La configuración local por sí sola no conecta ni publica el sitio.

Referencia: [Guía oficial de Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/).
