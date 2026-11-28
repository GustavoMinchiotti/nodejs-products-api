import 'dotenv/config';

export function validarConfiguracionAuth() {
  const variables = ['JWT_SECRET', 'JWT_EXPIRES_IN', 'AUTH_USERNAME', 'AUTH_PASSWORD'];
  if (variables.some((nombre) => !process.env[nombre]?.trim())
    || Buffer.byteLength(process.env.JWT_SECRET, 'utf8') < 32
    || process.env.JWT_EXPIRES_IN !== '1h') {
    const error = new Error('Configuracion de autenticacion incompleta o invalida');
    error.code = 'config/invalid-auth-env';
    throw error;
  }
}
