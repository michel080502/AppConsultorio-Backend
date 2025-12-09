
# Backend de App Consultorio Veterinario

Esta app creada con Node.js, Express y MongoDB sirve para definir la logica del negocio y como se manejaran los datos e interactuaran con la base de datos.

## Scripts

- `npm start` — Inicia el servidor en producción  
- `npm run dev` — Inicia el servidor en modo desarrollo con nodemon

## Dependencias principales
- express
- mongoose
- nodemailer
- jsonwebtoken
- bcrypt

## Variables de entorno
Crea un archivo `.env` con:

`PORT`

`MONGO_URI`

`JWT_SECRET`

`EMAIL_USER`

`EMAIL_PASS`

`EMAIL_HOST`

`EMAIL_PORT`

`FRONTEND_URL`

## Estructura del proyecto

```
/
├── controllers/
│   ├── pacienteController.js
│   └── usuarioController.js
├── models/
│   ├── Paciente.js
│   └── Usuario.js
├── routes/
│   ├── pacienteRoutes.js
│   └── usuarioRoutes.js
├── middleware/
│   └── authMiddleware.js
├── config/
│   └── db.js
├── helpers/
│   └── generarJWT.js
├── index.js
├── package.json
├── .env
└── README.md
```