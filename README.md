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
