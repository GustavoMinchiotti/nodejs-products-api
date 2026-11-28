import { Router } from 'express';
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
router.post('/create', crearProducto);
router.delete('/:id', eliminarProducto);
router.put('/:id', actualizarProducto);

export default router;
