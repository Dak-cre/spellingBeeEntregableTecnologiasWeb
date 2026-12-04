// Crea una cuenta de administrador (la contraseña se guarda cifrada)
import { adminSchema } from '@shared/esquemas/auth';
import { crearAdministrador } from '../api/admin';
import { validar, type Accion } from '../router/ayudantes';

export const registerAdminAction: Accion = (d) => crearAdministrador(validar(adminSchema, d));
