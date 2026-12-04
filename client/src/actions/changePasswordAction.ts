// Cambia la contraseña del administrador que tiene la sesión
import { cambiarPasswordSchema } from '@shared/esquemas/auth';
import { cambiarPassword } from '../api/admin';
import { validar, type Accion } from '../router/ayudantes';

export const changePasswordAction: Accion = (d) => cambiarPassword(validar(cambiarPasswordSchema, d));
