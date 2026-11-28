# Node.js Products API

Proyecto final del curso de Node.js de Academia BA. **En desarrollo.**

API Express con CRUD de productos, CORS, lectura global de JSON y manejo de errores. La persistencia en memoria es temporal: los productos se pierden al reiniciar el servidor. Firestore y autenticacion JWT estan pendientes.

## Ejecucion

Entorno verificado: Node.js 22.22.0 y npm 10.9.4.

1. Ejecutar `npm ci`.
2. Copiar `.env.example` a `.env` y ajustar `PORT` si es necesario.
3. Ejecutar `npm run start` (en PowerShell puede usarse `npm.cmd run start`).

El puerto predeterminado es 3000. Una ruta inexistente devuelve HTTP 404 con `{"message":"Ruta no encontrada"}`.

## Estructura

`index.js` configura el servidor. `routes` define los endpoints, `controllers` recibe solicitudes y devuelve respuestas, `services` contiene las validaciones y operaciones en memoria sin depender de Express, y `middlewares` maneja errores. `config` y `models` quedan reservadas para Firestore. Los archivos `auth.*.js` preparan la estructura futura; POST /auth/login todavia no esta habilitado.

## Endpoints de productos

| Metodo | Ruta | Respuesta exitosa |
| --- | --- | --- |
| GET | /api/products | 200, lista de productos |
| GET | /api/products/:id | 200, producto |
| POST | /api/products/create | 201, producto creado |
| PUT | /api/products/:id | 200, producto actualizado |
| DELETE | /api/products/:id | 200, producto eliminado |

POST y PUT reciben un objeto JSON completo, por ejemplo:

```json
{ "title": "Remera", "price": 300, "category": "remeras" }
```

El servidor genera identificadores string. title y category deben ser textos no vacios; price debe ser un numero JSON finito y no negativo (no se aceptan precios como texto). PUT requiere los tres campos y conserva el identificador. Los campos adicionales del cuerpo no se guardan.

Errores: 400 para datos invalidos o JSON mal formado, 404 para productos o rutas inexistentes y 500 para errores inesperados. Los errores devuelven un objeto con message.

## Dependencias y seguridad

Firebase queda fijado en 12.19.0. Los `overrides` mantienen `@firebase/app` 0.16.2 y `@firebase/app-compat` 0.5.18 compatibles con Node 22, y actualizan `@grpc/grpc-js` a 1.14.7 para corregir los avisos de seguridad de la version transitiva 1.9.16. No agregan dependencias directas.

La etapa inicial paso `npm audit` sin vulnerabilidades. En esta etapa se verificaron 48 solicitudes HTTP: CRUD completo, IDs string, precio cero, datos invalidos, JSON mal formado y productos inexistentes. Tambien se probaron CORS/preflight, el manejo de errores inesperados 500 en controlador/middleware y que /auth/login siga sin habilitarse. La conexion real a Firestore aun no esta implementada ni probada.

No versionar `.env`, `node_modules` ni archivos de credenciales. Se incluyen `.env.example` y `package-lock.json`.
