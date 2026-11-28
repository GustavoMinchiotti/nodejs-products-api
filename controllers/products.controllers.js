import * as productosService from '../services/products.services.js';

export function obtenerProductos(req, res, next) {
  try {
    res.status(200).json(productosService.obtenerProductos());
  } catch (error) {
    next(error);
  }
}

export function obtenerProductoPorId(req, res, next) {
  try {
    res.status(200).json(productosService.obtenerProductoPorId(req.params.id));
  } catch (error) {
    next(error);
  }
}

export function crearProducto(req, res, next) {
  try {
    res.status(201).json(productosService.crearProducto(req.body));
  } catch (error) {
    next(error);
  }
}

export function actualizarProducto(req, res, next) {
  try {
    res.status(200).json(productosService.actualizarProducto(req.params.id, req.body));
  } catch (error) {
    next(error);
  }
}

export function eliminarProducto(req, res, next) {
  try {
    res.status(200).json(productosService.eliminarProducto(req.params.id));
  } catch (error) {
    next(error);
  }
}
