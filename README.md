# FrontEnd Web - Proyecto Coral

Aplicación web desarrollada con Angular 20 para la gestión de las diferentes áreas y roles del Proyecto Coral.

## Requisitos

Antes de comenzar, instala las siguientes herramientas:

- [Node.js](https://nodejs.org/) compatible con Angular 20: `^20.19.0`, `^22.12.0` o `>=24.0.0`.
- npm, incluido con Node.js.
- Git, si el proyecto se descargará desde el repositorio.
- Google Chrome o Chromium, únicamente para ejecutar las pruebas unitarias.

Puedes comprobar la instalación con:

```bash
node --version
npm --version
```

## Instalación

Ubícate en la carpeta raíz del proyecto, donde se encuentra `package.json`, e instala las dependencias:

```bash
npm ci
```

Se recomienda `npm ci` porque utiliza las versiones registradas en `package-lock.json` y genera una instalación reproducible. Si estás modificando las dependencias del proyecto, puedes utilizar `npm install`.

### PowerShell en Windows

Si PowerShell muestra el error `npm.ps1 no está firmado digitalmente`, utiliza el ejecutable de npm directamente:

```powershell
npm.cmd ci
```

Los demás comandos de este documento también se pueden ejecutar reemplazando `npm` por `npm.cmd`.

## Configuración del backend

Durante el desarrollo, el frontend realiza sus solicitudes a `/api`. Angular redirige esas solicitudes mediante [proxy.conf.json](proxy.conf.json) al backend configurado actualmente:

```text
https://backen-de-gatito.onrender.com
```

El proxy se carga automáticamente al ejecutar `npm start`, por lo que no es necesario modificar las URLs de los servicios ni desactivar la seguridad CORS del navegador.

Para utilizar otro backend durante el desarrollo, cambia la propiedad `target` de `proxy.conf.json`. Por ejemplo:

```json
{
  "/api": {
    "target": "http://localhost:3000",
    "secure": false,
    "changeOrigin": true,
    "pathRewrite": {
      "^/api": ""
    }
  }
}
```

La URL utilizada en la compilación de producción se encuentra en `src/environments/environment.ts`. Antes de desplegar el frontend, verifica que esa URL corresponda al backend de producción y que el backend permita mediante CORS el dominio donde se publicará la aplicación.

## Levantar el proyecto en desarrollo

Ejecuta:

```bash
npm start
```

En PowerShell, si existe el problema de firma mencionado anteriormente:

```powershell
npm.cmd start
```

Cuando Angular termine de compilar, abre:

```text
http://localhost:4200/
```

El servidor recarga automáticamente la aplicación cuando detecta cambios en el código fuente.

Para utilizar otro puerto:

```bash
npm start -- --port 4300
```

Después abre `http://localhost:4300/`.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm start` | Inicia el servidor de desarrollo con el proxy del backend. |
| `npm run build` | Genera una compilación optimizada para producción. |
| `npm run watch` | Compila en modo desarrollo y permanece observando cambios. |
| `npm test` | Ejecuta las pruebas unitarias con Karma y Chrome. |
| `npm run ng -- generate component nombre` | Genera un componente utilizando Angular CLI. |

## Pruebas unitarias

Para ejecutar las pruebas en modo interactivo:

```bash
npm test
```

Para ejecutar todas las pruebas una sola vez y sin abrir una ventana de Chrome:

```bash
npm test -- --watch=false --browsers=ChromeHeadless
```

## Compilación para producción

Ejecuta:

```bash
npm run build
```

Los archivos generados se guardan dentro de `dist/front-app/`. Este contenido debe publicarse mediante un servidor web o servicio de hosting para aplicaciones estáticas.

Como Angular utiliza enrutamiento del lado del cliente, el servidor de producción debe redirigir las rutas desconocidas hacia `index.html`. De lo contrario, recargar una ruta interna puede producir un error 404.

## Solución de problemas

### La aplicación abre, pero no carga datos

- Comprueba que el backend configurado en `proxy.conf.json` esté disponible.
- Revisa las solicitudes a `/api` en la pestaña **Network** de las herramientas del navegador.
- El backend alojado en Render puede tardar en responder en la primera solicitud después de un periodo de inactividad.
- Si cambiaste `proxy.conf.json`, detén y vuelve a iniciar `npm start`.

### Error CORS

En desarrollo, inicia siempre la aplicación con `npm start` para que Angular utilice el proxy. En producción, CORS debe configurarse en el backend para permitir el dominio del frontend.

### El puerto 4200 está ocupado

Inicia Angular con otro puerto:

```bash
npm start -- --port 4300
```

### Dependencias inconsistentes

Vuelve a instalar las versiones exactas declaradas en el archivo de bloqueo:

```bash
npm ci
```

## Estructura principal

```text
src/
├── app/
│   ├── core/          # Autenticación, páginas y módulos funcionales
│   └── shared/        # Servicios, interceptores y elementos reutilizables
├── environments/      # URLs y configuración por entorno
└── styles.css         # Estilos globales
proxy.conf.json        # Proxy del backend para desarrollo
angular.json           # Configuración de compilación, pruebas y servidor
package.json           # Scripts y dependencias
```
