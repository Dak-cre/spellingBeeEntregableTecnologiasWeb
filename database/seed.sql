-- =====================================================================
--  Datos iniciales: UNA cuenta de administrador.
--    Usuario: admin      Contraseña: admin123
--  Entra con ella y crea tus propias cuentas en  Administración › Administradores.
--  Después cambia esta contraseña (menú de usuario › Cambiar contraseña).
--
--  La contraseña se guarda cifrada con bcrypt (pgcrypto), nunca en texto plano.
-- =====================================================================
INSERT INTO administradores (usuario, nombre, password_hash)
VALUES ('admin', 'Administrador', crypt('admin123', gen_salt('bf', 10)))
ON CONFLICT (usuario) DO NOTHING;
