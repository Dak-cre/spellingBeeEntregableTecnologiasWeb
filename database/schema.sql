-- =====================================================================
--  SPELLING BEE · Esquema de la base de datos (PostgreSQL 13 o superior)
--
--  Uso (desde la carpeta del proyecto):   npm run db:init
--  o a mano:   psql -U postgres -d spelling_bee -f database/schema.sql
--
--  ¡OJO! Este script BORRA y vuelve a crear todas las tablas.
--  Contraseñas y códigos de jueces se guardan cifrados con bcrypt.
-- =====================================================================
CREATE EXTENSION IF NOT EXISTS pgcrypto;   -- crypt() y gen_salt() para el seed

DROP TABLE IF EXISTS bitacora, notificaciones, calificaciones, turnos, palabras,
  jueces, participantes, vivo, concursos, administradores CASCADE;

-- ---------------------------------------------------------------------
--  Cuentas de administrador (se crean desde la pantalla "Administradores")
-- ---------------------------------------------------------------------
CREATE TABLE administradores (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario       VARCHAR(30)  NOT NULL UNIQUE,
  nombre        VARCHAR(100) NOT NULL DEFAULT 'Administrador',
  password_hash TEXT         NOT NULL,              -- bcrypt, nunca texto plano
  creado        TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------
--  Concursos. Sólo uno puede estar "en_curso" a la vez.
--  podio: los 3 primeros lugares guardados al finalizar [{nombre, escuela}]
-- ---------------------------------------------------------------------
CREATE TABLE concursos (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre               VARCHAR(100) NOT NULL,
  fecha                DATE         NOT NULL,
  hora                 VARCHAR(5)   NOT NULL DEFAULT '',
  sede                 VARCHAR(120) NOT NULL DEFAULT '',
  descripcion          VARCHAR(300) NOT NULL DEFAULT '',
  num_jueces           SMALLINT     NOT NULL CHECK (num_jueces BETWEEN 3 AND 7),
  limite_participantes INTEGER      CHECK (limite_participantes IS NULL OR limite_participantes >= 3), -- NULL = ilimitado
  estado               VARCHAR(12)  NOT NULL DEFAULT 'programado' CHECK (estado IN ('programado', 'en_curso', 'finalizado')),
  podio                JSONB,
  creado               TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX un_solo_concurso_en_curso ON concursos (estado) WHERE estado = 'en_curso';

-- ---------------------------------------------------------------------
--  Estado en vivo de cada concurso (ronda, turno actual, vista de la proyección…)
-- ---------------------------------------------------------------------
CREATE TABLE vivo (
  concurso_id     UUID PRIMARY KEY REFERENCES concursos (id) ON DELETE CASCADE,
  ronda           SMALLINT    NOT NULL DEFAULT 0 CHECK (ronda BETWEEN 0 AND 3),
  estado_ronda    VARCHAR(12) NOT NULL DEFAULT 'sin_iniciar' CHECK (estado_ronda IN ('sin_iniciar', 'en_curso', 'desempate', 'cerrada')),
  turno_actual_id UUID,
  vista           VARCHAR(15) NOT NULL DEFAULT 'espera',
  podio           UUID[]      NOT NULL DEFAULT '{}',   -- ids de 1.º, 2.º y 3.º
  revelados       SMALLINT[]  NOT NULL DEFAULT '{}',   -- lugares ya revelados
  contador_fin    BIGINT,                              -- fin del contador (ms desde 1970)
  segundos        INTEGER     NOT NULL DEFAULT 20,     -- tiempo de la muerte súbita
  desempatados    UUID[]      NOT NULL DEFAULT '{}',   -- participantes de la última muerte súbita
  actualizado     TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------
--  Participantes de cada concurso
-- ---------------------------------------------------------------------
CREATE TABLE participantes (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  concurso_id     UUID NOT NULL REFERENCES concursos (id) ON DELETE CASCADE,
  apellido        VARCHAR(100) NOT NULL,
  nombre          VARCHAR(100) NOT NULL,
  escuela         VARCHAR(100) NOT NULL,
  activo          BOOLEAN      NOT NULL DEFAULT TRUE,
  ronda_eliminado SMALLINT,
  motivo          VARCHAR(120),          -- si el admin lo eliminó (p. ej. trampa)
  pase            SMALLINT,              -- ronda en que el admin lo pasó directo
  creado          TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX un_participante ON participantes (concurso_id, lower(apellido), lower(nombre), lower(escuela));

-- ---------------------------------------------------------------------
--  Jueces de cada concurso. codigo_hash = código de acceso cifrado (bcrypt)
-- ---------------------------------------------------------------------
CREATE TABLE jueces (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  concurso_id UUID NOT NULL REFERENCES concursos (id) ON DELETE CASCADE,
  nombre      VARCHAR(100) NOT NULL,
  semblanza   TEXT         NOT NULL DEFAULT '',
  codigo_hash TEXT         NOT NULL,
  codigo_cifrado BYTEA,   
  activo      BOOLEAN      NOT NULL DEFAULT TRUE,
  creado      TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------
--  Banco de palabras por concurso y nivel
-- ---------------------------------------------------------------------
CREATE TABLE palabras (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  concurso_id UUID NOT NULL REFERENCES concursos (id) ON DELETE CASCADE,
  texto       VARCHAR(60) NOT NULL,
  dificultad  VARCHAR(12) NOT NULL CHECK (dificultad IN ('facil', 'intermedia', 'dificil')),
  usada       BOOLEAN     NOT NULL DEFAULT FALSE
);
CREATE UNIQUE INDEX un_palabra ON palabras (concurso_id, dificultad, lower(texto));

-- ---------------------------------------------------------------------
--  Turnos: participante + palabra en una ronda (orden de pase)
-- ---------------------------------------------------------------------
CREATE TABLE turnos (
  id              UUID PRIMARY KEY,
  concurso_id     UUID     NOT NULL REFERENCES concursos (id) ON DELETE CASCADE,
  ronda           SMALLINT NOT NULL,
  orden           INTEGER  NOT NULL,
  participante_id UUID     NOT NULL REFERENCES participantes (id) ON DELETE CASCADE,
  palabra_id      UUID     NOT NULL REFERENCES palabras (id),
  desempate       BOOLEAN  NOT NULL DEFAULT FALSE,   -- turno de muerte súbita
  estado          VARCHAR(10) NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'abierto', 'cerrado')),
  jueces          SMALLINT NOT NULL DEFAULT 0        -- jueces activos al abrir el turno
);
CREATE INDEX ix_turnos_concurso ON turnos (concurso_id, ronda);

-- ---------------------------------------------------------------------
--  Calificación de cada juez por turno (0 a 3 estrellas). El admin no las edita.
-- ---------------------------------------------------------------------
CREATE TABLE calificaciones (
  turno_id UUID     NOT NULL REFERENCES turnos (id) ON DELETE CASCADE,
  juez_id  UUID     NOT NULL REFERENCES jueces (id) ON DELETE CASCADE,
  puntaje  SMALLINT NOT NULL CHECK (puntaje BETWEEN 0 AND 3),
  fecha    TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (turno_id, juez_id)
);

-- ---------------------------------------------------------------------
--  Avisos para el administrador (campana) y bitácora de lo ocurrido
-- ---------------------------------------------------------------------
CREATE TABLE notificaciones (
  id          UUID PRIMARY KEY,
  concurso_id UUID REFERENCES concursos (id) ON DELETE CASCADE,
  tipo        VARCHAR(10) NOT NULL DEFAULT 'alerta',
  titulo      VARCHAR(120) NOT NULL,
  texto       TEXT NOT NULL,
  leida       BOOLEAN NOT NULL DEFAULT FALSE,
  fecha       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE bitacora (
  id          UUID PRIMARY KEY,
  concurso_id UUID REFERENCES concursos (id) ON DELETE CASCADE,
  nivel       VARCHAR(12) NOT NULL DEFAULT 'info',
  mensaje     TEXT NOT NULL,
  fecha       TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX ix_bitacora_fecha ON bitacora (fecha DESC);
