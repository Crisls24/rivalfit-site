# Retaly — Sitio web

![Astro 7](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

**Sitio oficial y página de descarga de Retaly, la app Android que cuenta tus
repeticiones con la cámara y las convierte en puntos para tu liga.**

[Ver el sitio](https://retaly.iscx.site) ·
[Código de la app](https://github.com/Crisls24/rivalfit-app)

[![Portada de Retaly: reta a tus amigos, que la cámara cuente](public/og.png)](https://retaly.iscx.site)

> **In English:** The official website for Retaly, a fitness app that counts
> reps with the phone's camera. It is a static Astro site with no UI framework,
> self-hosted behind nginx and Cloudflare.

El proyecto nació como RivalFit y el repositorio conserva ese nombre.

## Qué muestra este proyecto

- **Poco JavaScript:** Astro genera HTML estático. Los rangos interactivos y el
  contador de repeticiones usan scripts propios, sin React ni librerías de UI.
- **Accesibilidad:** navegación por teclado, enlace para saltar al contenido y
  respeto a `prefers-reduced-motion`.
- **SEO:** Open Graph, datos estructurados `SoftwareApplication`, `sitemap.xml`
  y `robots.txt`.
- **Datos personales fuera de Git:** los textos legales llevan marcadores que se
  llenan al compilar. Si falta un dato, el build se detiene en lugar de publicar
  un documento incompleto.
- **Un solo lugar para editar:** nombre, dominio, navegación y versión del APK
  viven en [`src/lib/site.ts`](src/lib/site.ts).

## Ejecutar el proyecto

Necesitas Node.js 22.12 o superior.

```sh
git clone https://github.com/Crisls24/rivalfit-site.git
cd rivalfit-site
npm install
```

Copia `legal_details.example.json` como `legal_details.json` y llena todos los
campos. Para probar en local sirven datos ficticios. Git ignora ese archivo.

```sh
npm run dev
```

El sitio queda en <http://localhost:4321>.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run check` | Revisa tipos y componentes de Astro |
| `npm run build` | Genera el sitio en `dist/` |
| `npm run preview` | Sirve `dist/` en local |

## Estructura

```text
src/
├── components/   # Secciones de la página, menú y pie
├── layouts/      # Estructura común, SEO y datos estructurados
├── legal/        # Textos de términos y privacidad
├── lib/          # Datos del sitio, rangos y textos legales
├── pages/        # Inicio, términos y privacidad
└── styles/       # Colores, tipografía y estilos
public/           # Imágenes, video, íconos y carpeta del APK
scripts/          # Generación de la imagen para redes
deploy/           # Ejemplo de configuración de nginx
```

## Despliegue

`npm run build` genera `dist/`, que nginx publica detrás de Cloudflare. El
servidor también debe:

- Entregar los `.apk` como `application/vnd.android.package-archive`.
- Permitir descargas grandes: el APK pesa unos 107 MB.
- Redirigir `rivalfit.iscx.site` a `retaly.iscx.site` conservando la ruta. Hay un
  ejemplo en [`deploy/nginx-retaly.example.conf`](deploy/nginx-retaly.example.conf).

El APK no se guarda en Git. Cada versión usa un nombre de archivo nuevo, porque
Cloudflare conserva los `.apk` durante una semana. Los pasos para publicar una
versión están en [`public/apk/README.md`](public/apk/README.md).

La imagen para redes se edita en `scripts/og.html` y se regenera con
`node scripts/gen-og.mjs`, que necesita Edge o Chrome.

## Autor

Desarrollado por [Cristopher (@Crisls24)](https://github.com/Crisls24).
