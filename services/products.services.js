import * as productosModel from '../models/products.models.js';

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

export async function obtenerProductos() {
  return await productosModel.obtenerProductos();
}

export async function obtenerProductoPorId(id) {
  if (typeof id !== 'string' || !id.trim() || id.includes('/')) {
    lanzarError('El identificador del producto no es valido', 400);
  }
  const producto = await productosModel.obtenerProductoPorId(id);
  if (!producto) {
    lanzarError('Producto no encontrado', 404);
  }
  return producto;
}

export async function crearProducto(datos) {
  const datosValidados = validarProducto(datos);
  return await productosModel.crearProducto(datosValidados);
}

export async function actualizarProducto(id, datos) {
  const datosValidados = validarProducto(datos);
  await obtenerProductoPorId(id);
  return await productosModel.actualizarProducto(id, datosValidados);
}

export async function eliminarProducto(id) {
  const producto = await obtenerProductoPorId(id);
  await productosModel.eliminarProducto(id);
  return producto;
}
