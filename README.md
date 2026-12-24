# Plataforma de Eventos e Inscripciones — Backend II

Proyecto de API REST desarrollado para el curso de **Backend II** de Coderhouse.

## Temática

**Plataforma de Eventos e Inscripciones**: API orientada a la futura gestión de usuarios, autenticación, creación y administración de eventos, inscripciones y control de cupos.

En esta primera etapa se establece la arquitectura base por capas con Express, módulos ESM y configuración de variables de entorno, dejando preparada la estructura para escalar en próximas entregas (autenticación con JWT, cookies y Passport, roles, autorización, CRUD de eventos, tickets/inscripciones y notificaciones).

## Tecnologías

- **Node.js** (con soporte de módulos ESM: `import`/`export`)
- **Express 5** (`express`)
- **Mongoose** (`mongoose`) para modelado y conexión a MongoDB
- **dotenv** (`dotenv`) para gestión de variables de entorno

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/emapcc/coderhouse-backend2-proyecto.git
cd coderhouse-backend2-proyecto
```

2. Instalar las dependencias:

```bash
npm install
```

## Configuración de variables de entorno

Crear un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example`:

```bash
cp .env.example .env
```

Variables disponibles:

| Variable     | Descripción                                      | Ejemplo                                           |
| ------------ | ------------------------------------------------ | ------------------------------------------------- |
| `PORT`       | Puerto donde escucha el servidor Express         | `8080`                                            |
| `NODE_ENV`   | Entorno de ejecución                             | `development`                                     |
| `MONGO_URL`  | URI de conexión a MongoDB                        | `mongodb://127.0.0.1:27017/plataforma_eventos`    |
| `JWT_SECRET` | Clave secreta para futura firma de tokens JWT    | `contrasenia_secreta`                             |


## Cómo ejecutar

- **Modo desarrollo** (recarga automática con `node --watch`):

```bash
npm run dev
```

- **Modo producción**:

```bash
npm start
```

Por defecto, el servidor se levanta en `http://localhost:8080` (o en el puerto definido en `PORT`).

## Estructura de carpetas

```text
coderhouse-backend2-proyecto/
├── src/
│   ├── app.js                     # Configuración de Express y rutas
│   ├── server.js                  # Conexión a DB e inicio del servidor
│   ├── config/
│   │   ├── config.js              # Lectura de variables de entorno con dotenv
│   │   └── database.js            # Conexión a MongoDB con Mongoose
│   ├── routes/
│   │   ├── health.router.js       # Ruta de verificación de estado
│   │   ├── events.router.js       # Rutas base del recurso events
│   │   └── sessions.router.js     # Rutas base del recurso sessions
│   ├── controllers/
│   │   ├── health.controller.js   # Controlador de health
│   │   ├── events.controller.js   # Controlador base de events
│   │   └── sessions.controller.js # Controlador base de sessions (sin lógica de auth)
│   ├── services/                  # Lógica de negocio (próximas entregas)
│   ├── repositories/              # Capa de repositorios (próximas entregas)
│   ├── dao/                       # Acceso a datos (próximas entregas)
│   ├── models/
│   │   ├── User.js                # Esquema y modelo base de usuario
│   │   └── Event.js               # Esquema y modelo base de evento
│   ├── middlewares/               # Middlewares personalizados (próximas entregas)
│   └── utils/                     # Utilidades y helpers (próximas entregas)
├── docs/
│   └── health.png                 # Captura de GET /api/health
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Rutas disponibles

| Método | Ruta                    | Estado | Descripción                                         |
| ------ | ----------------------- | ------ | --------------------------------------------------- |
| `GET`  | `/api/health`           | `200`  | Verifica que el servidor esté activo                |
| `GET`  | `/api/events`           | `200`  | Devuelve una lista vacía (sin lógica aún)           |
| `POST` | `/api/sessions/register`| `501`  | Estructura base para registro (pendiente)           |
| `POST` | `/api/sessions/login`   | `501`  | Estructura base para login (pendiente)              |
| `GET`  | `/api/sessions/current` | `501`  | Estructura base para sesión actual (pendiente)      |

## Evidencia

Captura de `GET /api/health` respondiendo `200 OK`:

![GET /api/health respondiendo OK](./docs/health.png)

