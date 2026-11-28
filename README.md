# Node.js Products API

Proyecto final del curso de Node.js de Academia BA. **En desarrollo.**

API Express con CRUD de productos persistidos en Cloud Firestore, CORS, lectura global de JSON y manejo de errores. La autenticacion JWT de la API esta pendiente.

## Ejecucion

Entorno verificado: Node.js 22.22.0 y npm 10.9.4.

1. Ejecutar `npm ci`.
2. Copiar `.env.example` a `.env`, completar las variables de Firebase y de la cuenta tecnica, y ajustar `PORT` si es necesario.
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

La autenticacion de la cuenta tecnica permite al backend acceder a Firestore; JWT y POST /auth/login de nuestra API todavia no estan implementados.

Referencia: [documentacion oficial de Firebase Authentication](https://firebase.google.com/docs/auth/web/password-auth) y [Firestore](https://firebase.google.com/docs/firestore/manage-data/add-data).

## Estructura

`index.js` configura el servidor y espera la conexion. `config/firebase.js` inicializa y autentica Firebase; `models/products.models.js` accede a Firestore. `routes` define los endpoints; `controllers` recibe solicitudes y devuelve respuestas; `services` valida los datos y llama al modelo sin depender de Express. `middlewares` maneja errores. Los archivos `auth.*.js` preparan la estructura futura; POST /auth/login todavia no esta habilitado.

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

Firestore genera identificadores string automaticos. El id de las respuestas corresponde al ID del documento; no se guarda como campo adicional. title y category deben ser textos no vacios; price debe ser un numero JSON finito y no negativo (no se aceptan precios como texto). PUT requiere los tres campos y conserva el identificador. Los campos adicionales del cuerpo no se guardan.

Errores: 400 para datos invalidos o JSON mal formado, 404 para productos o rutas inexistentes y 500 para errores inesperados. Los errores devuelven un objeto con message.

## Dependencias y seguridad

Firebase queda fijado en 12.19.0. Los `overrides` mantienen `@firebase/app` 0.16.2 y `@firebase/app-compat` 0.5.18 compatibles con Node 22, y actualizan `@grpc/grpc-js` a 1.14.7 para corregir los avisos de seguridad de la version transitiva 1.9.16. No agregan dependencias directas.

Verificacion de esta etapa: conexion real, UID autenticado, lectura del producto original, 46 solicitudes HTTP para CRUD/validaciones, persistencia tras reinicio, CORS/preflight y rutas desconocidas. Se verifico HTTP 500 con un fallo controlado del modelo y que Express no inicia con configuracion incompleta o UID incorrecto. El documento temporal fue eliminado; el producto original quedo intacto. npm audit: cero vulnerabilidades, sin cambiar dependencias ni overrides.

No versionar `.env`, `node_modules` ni archivos de credenciales. Se incluyen `.env.example` y `package-lock.json`.
