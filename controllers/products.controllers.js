import * as productosService from '../services/products.services.js';

export async function obtenerProductos(req, res, next) {
  try {
    res.status(200).json(await productosService.obtenerProductos());
  } catch (error) {
    next(error);
  }
}

export async function obtenerProductoPorId(req, res, next) {
  try {
    res.status(200).json(await productosService.obtenerProductoPorId(req.params.id));
  } catch (error) {
    next(error);
  }
}

export async function crearProducto(req, res, next) {
  try {
    res.status(201).json(await productosService.crearProducto(req.body));
  } catch (error) {
    next(error);
  }
}

export async function actualizarProducto(req, res, next) {
  try {
    res.status(200).json(await productosService.actualizarProducto(req.params.id, req.body));
  } catch (error) {
    next(error);
  }
}

export async function eliminarProducto(req, res, next) {
  try {
    res.status(200).json(await productosService.eliminarProducto(req.params.id));
  } catch (error) {
    next(error);
  }
}
