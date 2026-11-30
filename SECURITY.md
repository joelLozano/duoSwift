# Seguridad de DuoSwift

## Qué protege el código (ya implementado)

| Medida | Dónde | Para qué |
|---|---|---|
| Content-Security-Policy y Referrer-Policy | `vite.config.js` (se inyectan en el `index.html` de producción) | Solo se ejecutan scripts propios y de Google/Firebase; bloquea inyección de scripts, `<object>`, cambios de `<base>` y envío de formularios a otros sitios. GitHub Pages no permite encabezados HTTP, por eso van como `<meta>`. |
| Reglas de Firestore con validación | `firestore.rules` | Cada usuario solo lee/escribe su documento, solo con los campos `progress`, `name`, `updatedAt` y con tipos válidos. Todo lo demás está cerrado. |
| Firebase App Check (opcional) | `src/lib/backend.js` + secreto `VITE_FIREBASE_APPCHECK_SITE_KEY` | Solo tu app (no scripts ni bots que copien tu configuración) puede usar tu Firebase. |
| Contraseñas del modo local con PBKDF2 | `src/lib/backend.js` | En modo sin Firebase la contraseña nunca se guarda: solo un hash PBKDF2-SHA256 con sal aleatoria y 310 000 iteraciones. Las cuentas antiguas se migran solas al iniciar sesión. |
| Limpieza al cerrar sesión | `src/lib/backend.js` | Con Firebase, el progreso en caché se borra del dispositivo al cerrar sesión. |
| Dependencias sin vulnerabilidades conocidas | `package.json` (`overrides` de `@grpc/grpc-js`) | `npm audit` = 0 vulnerabilidades. |
| Secretos fuera del repositorio | `.gitignore`, GitHub Actions secrets | `.env.local` nunca se sube; el historial de git no contiene llaves. |

## Sobre la “API key” de Firebase que ven algunos escáneres

La configuración web de Firebase (`apiKey`, `projectId`, …) **siempre** termina dentro del JavaScript público: es un identificador del proyecto, no una contraseña. Por eso algunos antivirus, escáneres o GitHub la marcan como “dato expuesto”. Lo que realmente protege tus datos son: las **reglas de Firestore**, las **restricciones de la llave** y **App Check**. Hazlo en las consolas (pasos abajo).

## Checklist en las consolas (hazlo una vez)

### Google Cloud Console → APIs y servicios → Credenciales → tu “Browser key”
1. **Restricciones de aplicación** → *Sitios web (referentes HTTP)*:
   - `https://joellozano.github.io/duoSwift/*`
   - `http://localhost:5173/*` (solo si desarrollas con Firebase en local)
2. **Restricciones de API** → limita a las que usa la app:
   - Identity Toolkit API, Token Service API, Cloud Firestore API, Firebase App Check API (si usas App Check).
3. Si la llave estuvo publicada sin restricciones durante mucho tiempo, **rótala** (crea otra, actualiza el secreto `VITE_FIREBASE_API_KEY` y borra la anterior).

### Firebase Console
1. **Authentication → Configuración → Dominios autorizados**: deja solo `joellozano.github.io`, `localhost` y el dominio `*.firebaseapp.com` del proyecto.
2. **Authentication → Configuración → Protección contra la enumeración de correos**: activada.
3. **Authentication → Configuración → Política de contraseñas**: mínimo 8 caracteres (opcional, recomendado).
4. **Firestore → Reglas**: publica el contenido de `firestore.rules` (o `firebase deploy --only firestore:rules`).
5. **App Check**:
   - Registra la app web con **reCAPTCHA Enterprise** y copia la clave de sitio.
   - Guárdala en GitHub → Settings → Secrets and variables → Actions como `VITE_FIREBASE_APPCHECK_SITE_KEY`.
   - Despliega, revisa en *App Check → Métricas* que casi todas las solicitudes estén verificadas y luego activa **Aplicar (Enforce)** para Firestore y Authentication.

### GitHub (repositorio)
1. **Settings → Pages → Enforce HTTPS**: activado.
2. **Settings → Code security**: activa Dependabot alerts y Secret scanning.

## Si un navegador o antivirus marca el sitio como “peligroso”
1. Revisa el estado en Google Safe Browsing: <https://transparencyreport.google.com/safe-browsing/search?url=joellozano.github.io/duoSwift>
2. Si aparece como peligroso, verifica el sitio en **Google Search Console** y solicita una revisión en *Seguridad y acciones manuales*.
3. Si es otro antivirus (Norton, Avast, Kaspersky, etc.), cada uno tiene un formulario de “falso positivo”: envía la URL.
