import jwt from 'jsonwebtoken';

export function login(datos) {
  const { username, password } = datos || {};
  if (typeof username !== 'string' || !username.trim()
    || typeof password !== 'string' || !password.trim()) {
    const error = new Error('username y password deben ser textos no vacios');
    error.status = 400;
    throw error;
  }

  if (username !== process.env.AUTH_USERNAME || password !== process.env.AUTH_PASSWORD) {
    const error = new Error('Credenciales incorrectas');
    error.status = 401;
    throw error;
  }

  const token = jwt.sign({ sub: 'api-user' }, process.env.JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
  return { token, tokenType: 'Bearer', expiresIn: 3600 };
}
