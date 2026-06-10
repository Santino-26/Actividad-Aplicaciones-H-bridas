# Starbucks® at Home Argentina 🟢

**Actividad 09 - Rutas y Login**
Aplicaciones Híbridas | Diseño y Programación Web
Prof. Jonathan Cruz

##  Integrantes

| Nombre |
|--------|
| Braian Quiroz |
| Santino Iuvaro |
| Jordy Zuñiga |
| Adrian Flores |

---

## 📌 Descripción

Aplicación web inspirada en Stawrbucks® desarrollada con React en el frontend y Express en el backend. Permite navegar por el menú de cafés, ver el detalle de cada producto, registrarse, iniciar sesión y guardar favoritos.

---

## ⚙️ Tecnologías utilizadas

| Capa | Tecnología |
|------|-----------|
| Frontend | React 19 + Vite |
| Routing | React Router DOM v7 |
| Estilos | Bootstrap 5 + CSS custom |
| Backend | Node.js + Express |
| Autenticación | JWT (jsonwebtoken) |
| Encriptación | bcrypt |
| Base de datos | JSON (data/users.json) |

---

## 📁 Estructura del proyecto

```
starbucks-app/
├── backend/
│   ├── controllers/
│   │   └── userController.js   → lógica de register y login
│   ├── middlewares/
│   │   └── authMiddleware.js   → verificación del token JWT
│   ├── models/
│   │   └── User.js             → modelo de usuario (lectura/escritura en JSON)
│   ├── routes/
│   │   └── userRoutes.js       → rutas /register y /login
│   ├── data/
│   │   └── users.json          → base de datos de usuarios
│   ├── ProductManager.js       → lista de productos del menú
│   └── index.js                → servidor Express
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx      → barra de navegación con links y logout
    │   │   ├── Footer.jsx      → pie de página
    │   │   └── Card.jsx        → tarjeta reutilizable para productos
    │   ├── pages/
    │   │   ├── Home.jsx        → página principal con el menú
    │   │   ├── Login.jsx       → formulario de inicio de sesión
    │   │   ├── Register.jsx    → formulario de registro
    │   │   ├── Detail.jsx      → detalle de un producto por ID
    │   │   └── FavoritosPage.jsx → lista de productos favoritos
    │   ├── router/
    │   │   └── AppRouter.jsx   → configuración de rutas con BrowserRouter
    │   └── main.jsx            → punto de entrada de la app
    └── public/                 → imágenes, fuentes y estilos estáticos
```

---

## 🔀 Rutas de la aplicación

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | `Home.jsx` | Página principal con el menú de cafés |
| `/login` | `Login.jsx` | Formulario de inicio de sesión |
| `/register` | `Register.jsx` | Formulario de registro de usuario |
| `/producto/:id` | `Detail.jsx` | Detalle de un café por parámetro de ruta |
| `/favoritos` | `FavoritosPage.jsx` | Lista de favoritos del usuario |

---

## 🔑 Endpoints del backend

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| POST | `/api/users/register` | No | Registrar nuevo usuario |
| POST | `/api/users/login` | No | Login → devuelve token JWT |
| GET | `/api/products` | No | Listar todos los productos |
| GET | `/api/products/:id` | No | Obtener producto por ID |
| POST | `/api/products` | JWT | Crear producto |
| PUT | `/api/products/:id` | JWT | Actualizar producto |
| DELETE | `/api/products/:id` | JWT | Eliminar producto |

---

## ▶️ Cómo correr el proyecto

### 1. Instalar dependencias
```bash
npm run install:all
```

### 2. Crear el archivo de variables de entorno
```bash
cd backend
cp .env.example .env
cd ..
```

### 3. Arrancar todo
```bash
npm run dev
```

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:8080

---

## ✅ Criterios cubiertos

- ✅ BrowserRouter configurado en `AppRouter.jsx`
- ✅ Páginas: Home, Login, Register y Detail
- ✅ Navegación entre páginas con `Link` de React Router
- ✅ Estructura modular: `components/`, `pages/`, `router/`
- ✅ Estados con `useState` para controlar los formularios
- ✅ Validaciones en Login y Register (email, contraseña, nombre)
- ✅ Fetch POST al endpoint `/api/users/login` del backend
- ✅ Mensajes de error y éxito según respuesta de la API
- ✅ Detail con `useParams` para obtener el ID por ruta

## mongoDB
braianquiroz_db_user
contra:tripleN
