import { randomUUID } from 'node:crypto';

// Almacenamiento temporal: los datos se pierden al reiniciar el servidor.
const productos = [];

function lanzarError(message, status) {
  const error = new Error(message);
  error.status = status;
  throw error;
}

function validarProducto(datos) {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    lanzarError('Debe enviar un producto en formato JSON', 400);
  }

  const { title, price, category } = datos;
  if (typeof title !== 'string' || title.trim() === '') {
    lanzarError('title debe ser un texto no vacio', 400);
  }
  if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
    lanzarError('price debe ser un numero no negativo', 400);
  }
  if (typeof category !== 'string' || category.trim() === '') {
    lanzarError('category debe ser un texto no vacio', 400);
  }

  return { title: title.trim(), price, category: category.trim() };
}

export function obtenerProductos() {
  return productos;
}

export function obtenerProductoPorId(id) {
  const producto = productos.find((producto) => producto.id === id);
  if (!producto) {
    lanzarError('Producto no encontrado', 404);
  }
  return producto;
}

export function crearProducto(datos) {
  const datosValidados = validarProducto(datos);
  const producto = { id: randomUUID(), ...datosValidados };
  productos.push(producto);
  return producto;
}

export function actualizarProducto(id, datos) {
  const producto = obtenerProductoPorId(id);
  const datosValidados = validarProducto(datos);
  Object.assign(producto, datosValidados);
  return producto;
}

export function eliminarProducto(id) {
  const producto = obtenerProductoPorId(id);
  const indice = productos.findIndex((producto) => producto.id === id);
  productos.splice(indice, 1);
  return producto;
}
