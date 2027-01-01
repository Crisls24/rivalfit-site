export const SITE = {
  name: "Retaly",
  tagline: "Reta a tus amigos. Que la cámara cuente.",
  url: "https://retaly.iscx.site",
  lang: "es",
  locale: "es-MX",
  description:
    "Haz ejercicio frente a tu celular: Retaly cuenta tus repeticiones, suma puntos para tu liga y sube tu cuerpo de rango. Beta gratis para Android.",
} as const;

export const APP = {
  androidMin: "Android 10 o superior",
  apkLatestPath: "/apk/retaly-1.0.0-2.apk",
  apkVersionedPath: "/apk/retaly-1.0.0-2.apk",
} as const;

export const NAV_LINKS = [
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#ligas", label: "Ligas" },
  { href: "#rangos", label: "Rangos" },
] as const;

/** Se muestran en el pie de todas las páginas. */
export const LEGAL_LINKS = [
  { href: "/terminos/", label: "Términos" },
  { href: "/privacidad/", label: "Privacidad" },
] as const;
