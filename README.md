<div align="center">

[![Página de inicio de Retaly](docs/images/inicio.webp)](https://retaly.iscx.site)

# El sitio de Retaly

**La página donde se conoce y se descarga [Retaly](https://github.com/Crisls24/rivalfit-app), la app que cuenta tus repeticiones con la cámara.**

[![Ver el sitio](https://img.shields.io/badge/Ver_el_sitio-B8FF00?style=for-the-badge)](https://retaly.iscx.site)
[![Código de la app](https://img.shields.io/badge/Código_de_la_app-111111?style=for-the-badge&logo=flutter&logoColor=white)](https://github.com/Crisls24/rivalfit-app)

Astro · TypeScript · Tailwind CSS · nginx · Cloudflare

</div>

## Así se ve

![Sección de ligas: el último paga los tacos](docs/images/ligas.webp)

![Sección de rangos: forja tu cuerpo, de bronce a divino](docs/images/rangos.webp)

Los rangos cambian solos, al deslizar o al tocar una medalla.

## Cómo está hecho

- **Ligero:** páginas estáticas, sin React ni otra librería de interfaz.
- **Para todos:** se navega con teclado y las animaciones se detienen si la
  persona prefiere menos movimiento.
- **Fácil de encontrar y compartir:** mapa del sitio, datos para buscadores e
  imagen para redes.
- **Sin datos personales en el código:** los textos legales se completan al
  compilar. Si falta un dato, el sitio no se publica a medias.

## Por dentro

| HTML | CSS | JavaScript |
| :---: | :---: | :---: |
| 5.0 KB | 4.3 KB | 1.2 KB |

<div align="center"><sub>Página de inicio, comprimida con gzip, sin contar imágenes, video ni tipografías</sub></div>

```mermaid
flowchart LR
  A["Componentes<br/>de Astro"] --> C["astro build"]
  B["Datos legales<br/>fuera de Git"] --> C
  C -->|"falta un dato"| X["El build falla"]
  C --> D["HTML estático"] --> E["nginx"] --> F["Cloudflare"] --> G["Visitante"]
```

| El problema | La solución |
| --- | --- |
| El cuerpo y el nombre del rango podían cambiar a destiempo | La imagen se decodifica antes de cambiar la pantalla. Si eliges otro rango mientras carga, el anterior se descarta |
| El video y los rangos gastarían batería sin que nadie los vea | `IntersectionObserver` los pausa fuera de la pantalla |
| Cloudflare guarda cada APK una semana | Cada versión se publica con un nombre de archivo nuevo |
| El repositorio es público y los textos legales llevan datos personales | Marcadores que se llenan al compilar, con los caracteres especiales escapados |

→ [`Ranks.astro`](src/components/Ranks.astro)
· [`HowItWorks.astro`](src/components/HowItWorks.astro)
· [`legal.ts`](src/lib/legal.ts)

<details>
<summary><b>Ejecutar el código</b></summary>

<br>

Necesitas Node.js 22.12 o superior.

```sh
git clone https://github.com/Crisls24/rivalfit-site.git
cd rivalfit-site
npm install
```

Copia `legal_details.example.json` como `legal_details.json` y llena sus campos;
para probar sirven datos ficticios. Después:

```sh
npm run dev
```

Abre <http://localhost:4321>. Para revisar y compilar, usa `npm run check` y
`npm run build`.

</details>

<details>
<summary><b>Estructura y publicación</b></summary>

<br>

```text
src/
├── components/   # Una sección por archivo
├── legal/        # Términos y privacidad
├── lib/          # Datos del sitio y rangos
├── pages/        # Inicio, términos y privacidad
└── styles/       # Estilos
```

`npm run build` genera `dist/`, que nginx publica detrás de Cloudflare.

- [Cómo publicar una versión del APK](public/apk/README.md)
- [Ejemplo de configuración de nginx](deploy/nginx-retaly.example.conf)

</details>

---

<div align="center">

Hecho por [Cristopher](https://github.com/Crisls24) · El proyecto nació como RivalFit

</div>
