import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import productsRouter from './routes/products.routes.js';
import { manejarErrores } from './middlewares/error.middleware.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.use('/api/products', productsRouter);

// Este middleware debe quedar despues de las rutas de la aplicacion.
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

app.use(manejarErrores);

app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});
