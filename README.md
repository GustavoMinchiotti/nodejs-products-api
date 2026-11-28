# Node.js Products API

Proyecto final del curso de Node.js de Academia BA. **En desarrollo.**

La etapa inicial incluye un servidor Express, CORS, lectura global de JSON, configuracion por variables de entorno y respuestas 404 en JSON. Productos, Firestore y autenticacion estan pendientes.

## Ejecucion

Entorno verificado: Node.js 22.22.0 y npm 10.9.4.

1. Ejecutar `npm ci`.
2. Copiar `.env.example` a `.env` y ajustar `PORT` si es necesario.
3. Ejecutar `npm run start` (en PowerShell puede usarse `npm.cmd run start`).

El puerto predeterminado es 3000. Una ruta inexistente devuelve HTTP 404 con `{"message":"Ruta no encontrada"}`.

## Estructura

`index.js` es el punto de entrada. Las carpetas `config`, `controllers`, `middlewares`, `models`, `routes` y `services` estan reservadas para las siguientes etapas.

## Dependencias y seguridad

Firebase queda fijado en 12.19.0. Los `overrides` mantienen `@firebase/app` 0.16.2 y `@firebase/app-compat` 0.5.18 compatibles con Node 22, y actualizan `@grpc/grpc-js` a 1.14.7 para corregir los avisos de seguridad de la version transitiva 1.9.16. No agregan dependencias directas.

Verificacion de esta etapa: `npm audit` sin vulnerabilidades, inicio del servidor, CORS y respuesta 404 JSON. La conexion real a Firestore aun no esta implementada ni probada.

No versionar `.env`, `node_modules` ni archivos de credenciales. Se incluyen `.env.example` y `package-lock.json`.
