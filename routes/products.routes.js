import { Router } from 'express';
import { autenticarJWT } from '../middlewares/auth.middleware.js';
import {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from '../controllers/products.controllers.js';

const router = Router();

router.get('/', obtenerProductos);
router.get('/:id', obtenerProductoPorId);
router.post('/create', autenticarJWT, crearProducto);
router.delete('/:id', autenticarJWT, eliminarProducto);
router.put('/:id', autenticarJWT, actualizarProducto);

export default router;
