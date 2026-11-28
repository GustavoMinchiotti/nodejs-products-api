export function manejarErrores(error, req, res, next) {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'El cuerpo debe contener JSON valido' });
  }

  if (error.status === 400 || error.status === 401 || error.status === 404) {
    return res.status(error.status).json({ message: error.message });
  }

  console.error('Error inesperado. Codigo:', error.code || 'unknown');
  res.status(500).json({ message: 'Error interno del servidor' });
}
