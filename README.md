# Node.js Products API

Proyecto final del curso de Node.js de Academia BA. **En desarrollo.**

API Express con CRUD de productos persistidos en Cloud Firestore, CORS, lectura global de JSON y manejo de errores. Login JWT implementado: consultas publicas y operaciones de escritura protegidas.

## Ejecucion

Entorno verificado: Node.js 22.22.0 y npm 10.9.4.

1. Ejecutar `npm ci`.
2. Copiar `.env.example` a `.env`, completar las variables de Firebase, de la cuenta tecnica y de autenticacion JWT, y ajustar `PORT` si es necesario.
3. Ejecutar `npm run start` (en PowerShell puede usarse `npm.cmd run start`).

El puerto predeterminado es 3000. Una ruta inexistente devuelve HTTP 404 con `{"message":"Ruta no encontrada"}`.

## Configuracion de Firebase

Usar el SDK modular firebase instalado; no se utiliza Firebase Admin SDK. Crear una aplicacion Firebase, la base Firestore (default) y habilitar Authentication por correo y contrasena. La coleccion utilizada es products.

Completar localmente las variables de .env.example:

- FIREBASE_API_KEY, FIREBASE_AUTH_DOMAIN y FIREBASE_PROJECT_ID.
- FIREBASE_STORAGE_BUCKET, FIREBASE_MESSAGING_SENDER_ID y FIREBASE_APP_ID.
- FIREBASE_AUTH_EMAIL y FIREBASE_AUTH_PASSWORD de la cuenta tecnica.
- FIREBASE_AUTH_UID con el UID autorizado por las reglas de Firestore para leer y escribir en products.

Express inicia despues de autenticar la cuenta con signInWithEmailAndPassword, verificar su UID y comprobar el acceso a Firestore. Si falla, el proceso termina con codigo 1 y muestra un codigo de error sin credenciales. Los datos permanecen guardados despues de reiniciar el servidor.

La autenticacion de la cuenta tecnica permite al backend acceder a Firestore. Es independiente del login JWT de los clientes de nuestra API y utiliza credenciales diferentes.

Referencia: [documentacion oficial de Firebase Authentication](https://firebase.google.com/docs/auth/web/password-auth) y [Firestore](https://firebase.google.com/docs/firestore/manage-data/add-data).

## Estructura

`index.js` configura el servidor y espera la conexion. `config/firebase.js` inicializa y autentica Firebase; `models/products.models.js` accede a Firestore. `routes` define los endpoints; `controllers` recibe solicitudes y devuelve respuestas; `services` valida los datos y llama al modelo sin depender de Express. `middlewares` maneja errores. `config/auth.js` valida la configuracion JWT antes del inicio; los archivos `auth.*.js` implementan login por capas y `middlewares/auth.middleware.js` protege las escrituras.

## Endpoints de productos

| Metodo | Ruta | Acceso | Respuesta exitosa |
| --- | --- | --- | --- |
| POST | /auth/login | Publico | 200, token |
| GET | /api/products | Publico | 200, lista de productos |
| GET | /api/products/:id | Publico | 200, producto |
| POST | /api/products/create | JWT | 201, producto creado |
| PUT | /api/products/:id | JWT | 200, producto actualizado |
| DELETE | /api/products/:id | JWT | 200, producto eliminado |

POST y PUT reciben un objeto JSON completo, por ejemplo:

```json
{ "title": "Remera", "price": 300, "category": "remeras" }
```

Firestore genera identificadores string automaticos. El id de las respuestas corresponde al ID del documento; no se guarda como campo adicional. title y category deben ser textos no vacios; price debe ser un numero JSON finito y no negativo (no se aceptan precios como texto). PUT requiere los tres campos y conserva el identificador. Los campos adicionales del cuerpo no se guardan.

Errores: 400 para datos invalidos o JSON mal formado, 401 para credenciales de login incorrectas o falta de autenticacion, 403 para encabezados Bearer mal formados o tokens invalidos/expirados, 404 para productos o rutas inexistentes y 500 para errores inesperados. Los errores devuelven un objeto con message.

## Autenticacion JWT

Configurar localmente JWT_SECRET (al menos 32 bytes), JWT_EXPIRES_IN=1h, AUTH_USERNAME y AUTH_PASSWORD. Usar credenciales de API distintas de la cuenta tecnica Firebase. El arranque valida estas variables antes de contactar Firebase e iniciar Express.

Para generar un secreto aleatorio local se puede usar node:crypto con randomBytes(32).toString('hex'). No compartir ni versionar el resultado. La configuracion real permanece exclusivamente en .env; .env.example contiene valores ficticios.

Enviar username y password como textos no vacios a POST /auth/login. La respuesta exitosa contiene token, tokenType: Bearer y expiresIn: 3600. El JWT usa HS256 y solo incluye un identificador generico de usuario y las fechas de emision/expiracion, sin credenciales. Copiar el token recibido al encabezado Authorization de las operaciones protegidas.

Ejemplos HTTP con valores ficticios (reemplazar los marcadores localmente):

```http
POST /auth/login HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{ "username": "example-api-user", "password": "example-api-password" }
```

```http
POST /api/products/create HTTP/1.1
Host: localhost:3000
Authorization: Bearer TOKEN_OBTENIDO_EN_LOGIN
Content-Type: application/json

{ "title": "Producto de ejemplo", "price": 100, "category": "ejemplos" }
```

```http
PUT /api/products/ID_DEL_PRODUCTO HTTP/1.1
Host: localhost:3000
Authorization: Bearer TOKEN_OBTENIDO_EN_LOGIN
Content-Type: application/json

{ "title": "Producto actualizado", "price": 150, "category": "ejemplos" }
```

```http
DELETE /api/products/ID_DEL_PRODUCTO HTTP/1.1
Host: localhost:3000
Authorization: Bearer TOKEN_OBTENIDO_EN_LOGIN
```

GET /api/products y GET /api/products/:id no necesitan Authorization. Los tokens se verifican con HS256 y su expiracion; al vencer, se obtiene otro mediante login. No hay registro de usuarios ni refresh tokens.

## Dependencias y seguridad

Firebase queda fijado en 12.19.0. Los `overrides` mantienen `@firebase/app` 0.16.2 y `@firebase/app-compat` 0.5.18 compatibles con Node 22, y actualizan `@grpc/grpc-js` a 1.14.7 para corregir los avisos de seguridad de la version transitiva 1.9.16. No agregan dependencias directas.

Verificacion de esta etapa: 84 solicitudes HTTP para login, validaciones, acceso publico, rechazo sin token y con tokens manipulados/expirados o algoritmos no permitidos; CRUD autorizado, persistencia tras reinicio, CORS/preflight y rutas desconocidas. Ademas, se verificaron dos errores HTTP 500 controlados y seis configuraciones de arranque invalidas. El producto temporal fue eliminado y el original quedo intacto. npm audit: cero vulnerabilidades; sin cambios de dependencias ni overrides.

No versionar `.env`, `node_modules` ni archivos de credenciales. Se incluyen `.env.example` y `package-lock.json`.
