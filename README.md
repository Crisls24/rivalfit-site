# Retaly — Sitio oficial

Landing oficial y canal de descarga de Retaly: la app Android que convierte
el entrenamiento en una competencia real con tus amigos. Ligas privadas de
hasta 10 personas, ranking semanal y validación de repeticiones con visión por
computadora directamente en el teléfono.

Sitio estático de una sola página, sin backend ni llamadas a APIs en tiempo de
ejecución. Dominio configurado: <https://retaly.iscx.site>.

## Qué incluye

- **Landing completa:** Hero, Cómo funciona, Ligas, Rangos,
  Ranking global, Avance, Preguntas y Descarga.
- **Descarga de la beta Android:** CTA directo al APK más reciente.
- **Arte real de la app:** cuerpos, medallas e insignias de Retaly en WebP.
- **Rangos interactivos:** avanzan solos y cambian al deslizar, al tocar una
  medalla o al elegir hombre o mujer.
- **Contador en vivo:** el video de sentadillas suma una repetición por vuelta y
  solo se reproduce cuando está a la vista.
- **Accesibilidad:** navegación por teclado, skip link, `aria-label`s y respeto
  a `prefers-reduced-motion` (sin video ni movimiento automático).
- **SEO:** Open Graph/Twitter, datos estructurados `SoftwareApplication`,
  `robots.txt`, `sitemap.xml` y favicon.
- **Responsive:** composición adaptada de móvil a escritorio.

Este repositorio contiene únicamente el sitio público. La app móvil, el backend
y la infraestructura de despliegue viven en espacios separados.

## Stack

| Capa          | Tecnología                                            |
| ------------- | ----------------------------------------------------- |
| Framework     | Astro 7 (salida estática)                             |
| Lenguaje      | TypeScript 6 en modo estricto                         |
| Estilos       | CSS propio en `global.css` sobre Tailwind CSS v4      |
| Tipografías   | Poppins (auto-hosteada)                               |
| Interactividad| Scripts nativos del navegador, sin framework de UI    |

## Requisitos

- Node.js 20 o superior
- npm

## Desarrollo

```sh
git clone https://github.com/Crisls24/rivalfit-site.git
cd rivalfit-site
npm install
npm run dev
```

El servidor de desarrollo queda disponible en <http://localhost:4321>.

| Comando           | Qué hace                                    |
| ----------------- | ------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga en vivo  |
| `npm run build`   | Genera el sitio estático en `dist/`         |
| `npm run preview` | Sirve `dist/` localmente                    |
| `npm run check`   | Type-check y diagnósticos de Astro          |

Antes de dar por terminado un cambio, ejecuta `npm run check` y `npm run build`.

## Estructura

```text
.
├── astro.config.mjs          # Dominio base y plugin de Tailwind
├── public/
│   ├── apk/                  # Contrato de descarga + APK local (no versionado)
│   ├── assets/retaly/        # Capturas, video de sentadillas y rangos (WebP)
│   ├── assets/videos/        # Clips del diseño anterior, ya sin uso
│   ├── favicon.svg
│   ├── og.png                # Imagen social 1200×630
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   ├── gen-og.mjs            # Regenera public/og.png a partir de og.html
│   ├── og.html               # Diseño de la imagen social
│   └── gen-poster.ps1        # Poster del diseño anterior, ya sin uso
└── src/
    ├── components/           # Una sección por archivo, más Nav, Footer, Logo y Phone
    ├── layouts/
    │   └── Layout.astro      # Head SEO/OG, JSON-LD y tipografía
    ├── lib/
    │   ├── ranks.ts          # Rangos del cuerpo y del ranking global
    │   └── site.ts           # Nombre, URL, descripción, navegación, legales y APK
    ├── pages/
    │   └── index.astro       # Composición de la página
    └── styles/
        └── global.css        # Colores, tipografía y estilos de cada sección
```

Puntos de edición:

- **Datos globales:** `src/lib/site.ts` es la fuente única para nombre, dominio,
  descripción, navegación y rutas del APK.
- **Términos y Privacidad:** cuando existan las páginas, agrégalas a
  `LEGAL_LINKS` en `src/lib/site.ts` y aparecen en el pie.
- **Contenido de secciones:** los textos y arrays viven en su componente
  correspondiente; no se duplican entre archivos.
- **Metadatos:** `src/layouts/Layout.astro` centraliza SEO, Open Graph y JSON-LD.
- **Dominio:** si cambia, actualiza también `astro.config.mjs`, `public/robots.txt`
  y `public/sitemap.xml`.

## Descarga del APK

El botón de descarga apunta directamente a `/apk/retaly-1.0.0-2.apk`. Hoy el
sitio **no** consulta `SHA256SUMS` ni muestra el hash en pantalla: el enlace está
siempre activo y devolverá 404 si el archivo no está presente en el despliegue.

El APK firmado y los checksums **no se versionan** (ver `.gitignore`). Un clon
nuevo no incluye un APK descargable; para probar la descarga en local, copia el
release antes de arrancar el servidor o hacer el build.

Publicar una nueva beta:

```powershell
# 1. Copia el APK firmado con un nombre NUEVO (retaly-<versión>-<compilación>.apk):
#    Cloudflare guarda cada .apk una semana. Cambia también apkLatestPath en src/lib/site.ts
#    y la redirección de rivalfit-latest.apk en el nginx del servidor.
Copy-Item .\build\app\outputs\flutter-apk\app-release.apk .\public\apk\retaly-1.0.0-2.apk

# 2. Genera checksums para verificación manual
Get-FileHash .\public\apk\retaly-*.apk -Algorithm SHA256 |
  ForEach-Object { "$($_.Hash.ToLower())  $(Split-Path $_.Path -Leaf)" } |
  Set-Content .\public\apk\SHA256SUMS -Encoding ascii
```

En Linux/CI:

```bash
cd public/apk
sha256sum retaly-*.apk > SHA256SUMS
```

El contrato completo de la carpeta está en `public/apk/README.md`.

## Assets

- **Arte de la app:** `public/assets/retaly/` tiene las capturas, el video de
  sentadillas y los rangos. Salen de la app Retaly, ya comprimidos.
- **Clips anteriores:** `public/assets/videos/` y `scripts/gen-poster.ps1` son del
  diseño anterior y la página ya no los usa.
- **OG image:** se edita en `scripts/og.html` y se regenera con
  `node scripts/gen-og.mjs` (usa el Edge o Chrome instalado).
- La carpeta local `/Videos/` contiene copias de trabajo y está ignorada por Git.

## Despliegue

`npm run build` genera `dist/`, que se publica como sitio estático detrás de
nginx. La configuración del servidor, el túnel y las credenciales se gestionan
fuera de este repositorio.

El servidor debe:

- Servir `dist/` como raíz del dominio configurado.
- Incluir `public/apk/retaly-1.0.0-2.apk` en el despliegue.
- Entregar los `.apk` con `Content-Type: application/vnd.android.package-archive`.
- Permitir descargas de archivos grandes (el APK pesa unos 107 MB).
- Redirigir el dominio anterior (`rivalfit.iscx.site`) a `retaly.iscx.site`
  conservando la ruta. Ejemplo en `deploy/nginx-retaly.example.conf`.

## Seguridad

- **Nunca** versionar `.env`, tokens, claves de API, `service_role`, credenciales
  del túnel, keystores (`*.jks`) ni `key.properties`.
- El APK firmado y `SHA256SUMS` tampoco se suben al repositorio.
- El sitio es estático y no expone claves en el HTML ni en el JavaScript.
- La firma del APK y la infraestructura se manejan en entornos privados.
- Si se agregan formularios, analítica o servicios externos, usa variables de
  entorno y solo claves públicas diseñadas para el cliente.

## Documentación interna

El PRD y el registro de infraestructura se mantienen fuera del repositorio
público. No copies secretos, hosts internos ni credenciales en la documentación
versionada.
