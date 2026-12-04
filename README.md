# 🐝 Spelling Bee

Aplicación completa para el concurso de deletreo **Spelling Bee**:

- **React + TypeScript** (React Router en modo data: loaders, actions y `<Form>`).
- **Node + Express**.
- **PostgreSQL**.

Todo funciona en tiempo real: el administrador, la proyección y los jueces se actualizan solos.

---

## 1. Requisitos

| Programa | Versión | Comprobar |
|---|---|---|
| Node.js | 20 o superior | `node -v` |
| PostgreSQL | 13 o superior | `psql --version` (o pgAdmin) |

---

## 2. Instalación (una sola vez)

Abre una terminal **en la carpeta del proyecto** (donde está este README).

```bash
# 1) Instala dependencias (servidor y aplicación a la vez)
npm install

# 2) Crea el archivo de configuración del servidor
#    Windows (PowerShell):  copy server\.env.ejemplo server\.env
#    macOS / Linux:         cp server/.env.ejemplo server/.env
#    …y edita server/.env: pon la contraseña de tu usuario de PostgreSQL

# 3) Crea la base de datos, las tablas y la cuenta de administrador
npm run db:init
```

> ⚠️ `npm run db:init` **borra y vuelve a crear** las tablas. Úsalo sólo la primera vez, o cuando quieras empezar de cero.

---

## 3. Arrancar

```bash
npm run dev
```

Esto levanta las dos partes juntas:

- **API** en http://localhost:4000
- **Aplicación** en **http://localhost:5173** ← abre esta

Si prefieres dos terminales, usa `npm run servidor` en una y `npm run cliente` en la otra.

### Primera entrada

1. Entra con **usuario `admin`** y **contraseña `admin123`**. Es la única cuenta que trae la base de datos.
2. Ve a **menú de usuario › Administradores**.
3. Crea las cuentas de tu equipo con **Nuevo administrador**.
4. Cambia la contraseña de `admin` con **Cambiar mi contraseña**.

Todas las contraseñas se guardan **cifradas con bcrypt**. Los códigos de los jueces también: por eso cada código se muestra **una sola vez**, al crearlo o regenerarlo.

### Jueces y proyección en otras computadoras

Todas deben estar en la misma red. La terminal de `npm run dev` muestra una dirección como `http://192.168.1.20:5173`.

- **Jueces:** abren esa dirección y entran en **Acceso para jueces** con su código.
- **Proyección:** se abre en `http://192.168.1.20:5173/#/proyeccion`. Da un clic en la pantalla para activar la voz y la pantalla completa.

---

## 4. Guía para conectar la base de datos

La conexión se configura en **`server/.env`**:

```
DATABASE_URL=postgresql://USUARIO:CONTRASEÑA@SERVIDOR:PUERTO/BASE_DE_DATOS
```

Ejemplo típico en Windows con PostgreSQL recién instalado:

```
DATABASE_URL=postgresql://postgres:MiClave123@localhost:5432/spelling_bee
```

- **USUARIO:** normalmente `postgres`.
- **CONTRASEÑA:** la que elegiste al instalar PostgreSQL. Si tiene caracteres especiales, escríbelos codificados: `@`→`%40`, `#`→`%23`, `:`→`%3A`, `/`→`%2F`.
- **PUERTO:** `5432` salvo que lo hayas cambiado.
- **BASE_DE_DATOS:** `spelling_bee`. `npm run db:init` la crea si no existe.

**Hacerlo a mano (sin `db:init`)**, con psql o con la herramienta de consultas de pgAdmin:

```sql
CREATE DATABASE spelling_bee;
-- conéctate a spelling_bee y ejecuta, en este orden:
--   database/schema.sql   (tablas)
--   database/seed.sql     (cuenta admin / admin123)
```

### Errores comunes

| Mensaje | Qué hacer |
|---|---|
| `password authentication failed` / `autentificación password falló` | La contraseña en `server/.env` no es la de PostgreSQL. |
| `ECONNREFUSED 127.0.0.1:5432` | PostgreSQL no está encendido. En Windows: *Servicios › postgresql-x64 › Iniciar*. |
| `database "spelling_bee" does not exist` | Ejecuta `npm run db:init`. |
| `No hay un concurso en curso` | En el panel, pulsa **Activar** en el concurso que vas a jugar. |
| `"tsx" no se reconoce…` | Te faltó `npm install` en la carpeta del proyecto. |

---

## 5. Flujo del concurso

1. **Panel › Nuevo concurso.** Configura:
   - nombre, fecha y hora (opcional)
   - sede y descripción
   - jueces, de 3 a 7
   - participantes: **ilimitado** o con **máximo**

   Después pulsa **Activar** en ese concurso.
2. **Concurso › Participantes / Jueces / Palabras.**
   - Al crear un juez aparece su código una vez.
   - En **Palabras** se avisa (sin bloquear) si faltan palabras o si el banco no está balanceado. También puedes **importar** palabras de otro concurso.
   - Los participantes también se inscriben solos desde la página pública: **Próximos concursos › Más información › Inscribirme**.
3. **En vivo › Control en vivo › Iniciar ronda 1.**
   - De inmediato pasa el primer participante y la voz lee su **nombre y palabra**.
   - En cada pantalla hay botones para **escuchar el nombre** o **repetir la palabra**.
   - El administrador puede **cambiar la palabra** del turno.
4. **Jueces:** califican con **0 a 3 estrellas**, como en Google. Tocar otra vez la estrella elegida baja una; con 1 estrella, vuelve a 0. El administrador no puede cambiar calificaciones.
5. **Siguiente participante**, hasta terminar los turnos, y luego **Cerrar ronda**:
   - En cada ronda salen ⌊inscritos ÷ 3⌋.
   - Si hay empate en el corte, aparece "Candidatos a muerte súbita, ¿desea iniciar?".
   - La ronda final no tiene muerte súbita: define el 1.º, 2.º y 3.º lugar.
6. **Revelar ganadores.**
   - Abre los sobres uno por uno o en secuencia.
   - Al abrir los tres, caen los nombres de todos los participantes a los lados.
   - Luego pulsa **Finalizar concurso**: el podio queda guardado en **Concursos anteriores**.

Durante la ronda también puedes **eliminar** a un participante (por ejemplo, por trampa) o **pasarlo directo** a la siguiente ronda. Ambas acciones piden confirmación.

---

## 6. Estructura del proyecto

```
spelling-bee/
├─ package.json            scripts: dev, db:init, build, start (workspaces: server + client)
├─ database/
│  ├─ schema.sql           tablas (administradores, concursos, vivo, participantes, jueces,
│  │                       palabras, turnos, calificaciones, notificaciones, bitacora)
│  └─ seed.sql             la única cuenta inicial: admin / admin123 (cifrada)
├─ shared/                 ← lo usan el servidor Y la aplicación
│  ├─ tipos.ts             modelos (Concurso, Participante, Turno, Vivo…)
│  ├─ vistas.ts            qué datos ve cada pantalla (la proyección nunca recibe puntajes)
│  ├─ esquemas/            validaciones zod de cada formulario
│  └─ logica/              reglas del concurso (funciones puras)
│     ├─ concurso.ts       iniciar ronda, siguiente turno, votar, cerrar ronda, muerte súbita
│     ├─ manual.ts         eliminar, pasar directo, cambiar palabra, revelar, reiniciar
│     ├─ calculos.ts       puntajes y clasificación      ├─ cortes.ts   quién sale / empates
│     ├─ turnos.ts         turno actual y pendientes     ├─ ordenPase.ts orden de pase público
│     └─ palabrasRonda.ts  reparto de palabras           └─ errores.ts  ErrorRegla
├─ server/
│  ├─ .env.ejemplo         copia como .env (conexión a PostgreSQL)
│  └─ src/
│     ├─ index.ts          arranque de Express (y sirve client/dist en producción)
│     ├─ config.ts · db.ts · errores.ts · tiempoReal.ts (avisos por Server-Sent Events)
│     ├─ seguridad/        token.ts (JWT), middleware.ts (requiereRol), intentos.ts (bloqueo)
│     ├─ estado/           cargarEstado / guardarEstado / conEstado: leer el concurso de la BD,
│     │                    aplicar una regla de shared/logica y guardar sólo lo que cambió
│     ├─ servicios/        auth, administradores, concursos, participantes, jueces,
│     │                    palabras, vivo, bitacora  (aquí están las consultas SQL)
│     ├─ rutas/            publico.ts (/api/…), admin.ts (/api/admin/…), juez.ts (/api/juez/…)
│     └─ scripts/initDb.ts crea la base y ejecuta schema.sql + seed.sql
└─ client/
   ├─ vite.config.ts       alias @shared y proxy /api → puerto 4000
   └─ src/
      ├─ main.tsx          arranque + escucha de cambios en tiempo real
      ├─ router/           rutas.ts, rutasPublicas.ts, rutasAdmin.ts (mapa de pantallas)
      │                    ayudantes.ts (formulario, validar, responder, despacharIntent)
      ├─ loaders/          UN archivo por loader:  inicioLoader.ts, registerLoader.ts,
      │                    participantesLoader.ts, controlLoader.ts, juezPanelLoader.ts…
      ├─ actions/          UN archivo por action:  registerAction.ts, loginAdminAction.ts,
      │                    registerParticipanteAction.ts, startRoundAction.ts,
      │                    changeWordAction.ts, rateTurnAction.ts, registerAdminAction.ts…
      ├─ api/              cliente.ts (fetch + token) y publico.ts, auth.ts, admin.ts, vivo.ts
      ├─ pages/            publico/, admin/, juez/  (una por pantalla)
      ├─ components/       piezas de ≤ 30 líneas, agrupadas por pantalla:
      │                    ui/ dialogos/ layout/ home/ auth/ comun/ admin/ control/
      │                    juez/ proyeccion/ ganadores/ voz/
      ├─ hooks/            useAccion, useDialogoFormulario, useCalificar, useAnuncioTurno…
      ├─ contextos/        SesionContexto, NotificacionesContexto, CodigoContexto (useContext)
      ├─ utils/            sesion.ts, voz.ts, tiempoReal.ts, formato.ts, confeti.ts
      └─ styles/           ver la sección 7
```

### ¿Cómo viaja una acción? (ejemplo: calificar)

```
PanelJuez → SeccionCalificar (useCalificar) → fetcher.submit({ intent: 'calificar' })
  → actions/juezAction.ts → actions/rateTurnAction.ts (valida con zod)
  → api/vivo.ts calificar() → POST /api/juez/calificar
  → server/rutas/juez.ts → servicios/vivo.ts calificar() → conEstado(votar)
  → guarda en PostgreSQL → avisa por /api/eventos → todas las pantallas recargan su loader
```

### Agregar una pantalla nueva

1. Crea el loader `client/src/loaders/miPantallaLoader.ts` y, si hace falta, `actions/miPantallaAction.ts`.
2. Crea la página en `client/src/pages/…` y regístrala en `router/rutasAdmin.ts` o `router/rutas.ts`.
3. Si necesita datos nuevos, agrega la ruta en `server/src/rutas/` y la consulta en `server/src/servicios/`.

---

## 7. Cambiar colores y tipos de letra

Todo está en **`client/src/styles/variables.css`**, agrupado y comentado:

| Grupo | Qué cambia |
|---|---|
| 1. Color primario | dorado: botones principales, palabra, estrellas |
| 2. Color secundario | morado: insignias, avatares, resplandor |
| 3. Fondos y superficies | fondo de página, tarjetas, menús |
| 4. Texto | principal, tenue y apagado |
| 5. Bordes | normal y fuerte |
| 6. Estados | éxito (verde) y error (rojo) |
| 7. Botones | fondo, texto, sombra y redondeo de cada tipo |
| 8. Diálogos | velo negro y panel de cristal |
| 9. Muerte súbita | rojos de suspenso |
| 10. Oro, plata y bronce | medallas, sobres y podio |
| 11. Lluvia de nombres | color y transparencia |
| 12. Tipografía | una sola familia (Poppins) y sus pesos |
| 13. Formas | radios y sombras |

Los demás archivos de `styles/` están separados por pantalla:

- `base`, `componentes`, `layout`
- `publico`, `admin`, `juez`, `proyeccion`, `sobres`

---

## 8. Producción (opcional)

```bash
npm run build     # compila la aplicación en client/dist
npm start         # la API sirve también la aplicación en http://localhost:4000
```

Antes de usarla en producción cambia `JWT_SECRET` en `server/.env` por un texto largo y secreto.

## 9. Comprobar que todo compila

```bash
npm run revisar   # revisa tipos del servidor y compila la aplicación
```
