import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { conectarFirebase } from './config/firebase.js';
import productsRouter from './routes/products.routes.js';
import authRouter from './routes/auth.routes.js';
import { validarConfiguracionAuth } from './config/auth.js';
import { manejarErrores } from './middlewares/error.middleware.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.use('/auth', authRouter);
app.use('/api/products', productsRouter);

// Este middleware debe quedar despues de las rutas de la aplicacion.
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

app.use(manejarErrores);

try {
  validarConfiguracionAuth();
  await conectarFirebase();
  app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
  });
} catch (error) {
  console.error('No se pudo iniciar la aplicacion. Codigo:', error.code || 'unknown');
  process.exit(1);
}
