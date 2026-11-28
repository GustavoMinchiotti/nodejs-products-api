import * as authService from '../services/auth.services.js';

export function login(req, res, next) {
  try {
    res.status(200).json(authService.login(req.body));
  } catch (error) {
    next(error);
  }
}
