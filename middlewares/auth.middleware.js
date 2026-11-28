import jwt from 'jsonwebtoken';

export function autenticarJWT(req, res, next) {
  const authorization = req.get('Authorization');
  if (!authorization) {
    return res.status(401).json({ message: 'Se requiere autenticacion' });
  }

  const coincidencia = /^Bearer ([^\s]+)$/i.exec(authorization);
  if (!coincidencia) {
    return res.status(403).json({ message: 'Formato de autenticacion invalido' });
  }

  try {
    jwt.verify(coincidencia[1], process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    return res.status(403).json({ message: 'Token invalido o expirado' });
  }
  next();
}
