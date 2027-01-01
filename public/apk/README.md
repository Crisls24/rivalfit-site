# /apk — Descarga del APK

Carpeta de publicación del APK firmado de Retaly para Android. El botón de
descarga del sitio apunta directamente a `retaly-1.0.0-2.apk`.

## Archivos esperados

```text
public/apk/
├── retaly-1.0.0-2.apk      # versión publicada
└── SHA256SUMS              # opcional: checksums para verificación manual
```

> Solo este `README.md` se versiona. El APK y `SHA256SUMS` están en
> `.gitignore` y se copian al despliegue.

## Comportamiento actual del sitio

- El CTA enlaza a `/apk/retaly-1.0.0-2.apk` de forma directa.
- El sitio no comprueba la existencia del archivo ni muestra el hash en
  tiempo de ejecución.
- Si `retaly-1.0.0-2.apk` no está en el despliegue, el enlace devuelve 404.

## Cómo publicar un release

```powershell
# 1. Copia el APK firmado con un nombre NUEVO (retaly-<versión>-<compilación>.apk):
#    Cloudflare guarda cada .apk una semana. Cambia también apkLatestPath en src/lib/site.ts
#    y la redirección de rivalfit-latest.apk en el nginx del servidor.
Copy-Item .\build\app\outputs\flutter-apk\app-release.apk .\public\apk\retaly-1.0.0-2.apk

# 2. Genera checksums
Get-FileHash .\public\apk\retaly-*.apk -Algorithm SHA256 |
  ForEach-Object { "$($_.Hash.ToLower())  $(Split-Path $_.Path -Leaf)" } |
  Set-Content .\public\apk\SHA256SUMS -Encoding ascii
```

Linux/CI (formato GNU):

```bash
cd public/apk
sha256sum retaly-*.apk > SHA256SUMS
```

## Validación

1. `npm run build` copia `public/` completo a `dist/`.
2. Verifica que `dist/apk/retaly-1.0.0-2.apk` exista antes de desplegar.
3. El servidor debe entregar el archivo con
   `Content-Type: application/vnd.android.package-archive`.
4. Verificación manual del hash:

   ```powershell
   Get-FileHash .\public\apk\retaly-1.0.0-2.apk -Algorithm SHA256
   ```

## Notas de seguridad

- **Nunca** versionar keystores (`*.jks`), `key.properties` ni credenciales.
- No incrustar datos de firma, claves o tokens en el HTML del sitio.
- Comparte el checksum por un canal confiable si lo usas para verificar la
  descarga.
