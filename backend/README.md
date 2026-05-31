# 📌 Sistema de Gestión – Evaluación 3

Aplicación web para la gestión de **Usuarios, Perfiles, Empresas y Postulaciones**.  
Proyecto desarrollado en **React + Node.js/Express** con conexión a una **API REST**.

---

## 🚀 Características principales

- **Frontend (React):**
  - Login y registro de usuarios.
  - Dashboard con saludo personalizado.
  - CRUD completo para:
    - Usuarios
    - Perfiles
    - Empresas
    - Postulaciones
  - Navegación mediante menú superior.

- **Backend (Node.js/Express):**
  - API REST con endpoints protegidos por JWT.
  - CRUD para usuarios, perfiles, empresas y postulaciones.
  - Documentación con Swagger.
  - Conexión a base de datos.

---

## 📂 Rutas principales en el frontend

- `/` → Login  
- `/register` → Registro de usuario  
- `/dashboard` → Panel principal con saludo y logout  
- `/usuarios` → CRUD de usuarios  
- `/perfiles` → CRUD de perfiles  
- `/empresas` → CRUD de empresas  
- `/postulaciones` → CRUD de postulaciones  

---

## 📌 Endpoints de la API

### Autenticación
- `POST /auth/login` → Inicia sesión con correo y contraseña.  
- `GET /auth/profile` → Devuelve datos del usuario autenticado.  

### Usuarios
- `GET /usuarios` → Listar usuarios.  
- `POST /usuarios` → Crear usuario.  
- `PUT /usuarios/:id` → Editar usuario.  
- `DELETE /usuarios/:id` → Eliminar usuario.  

### Perfiles
- `GET /perfiles` → Listar perfiles.  
- `POST /perfiles` → Crear perfil.  
- `PUT /perfiles/:id` → Editar perfil.  
- `DELETE /perfiles/:id` → Eliminar perfil.  

### Empresas
- `GET /empresas` → Listar empresas.  
- `POST /empresas` → Crear empresa.  
- `PUT /empresas/:id` → Editar empresa.  
- `DELETE /empresas/:id` → Eliminar empresa.  

### Postulaciones
- `GET /postulaciones` → Listar postulaciones.  
- `POST /postulaciones` → Crear postulacion.  
- `PUT /postulaciones/:id` → Editar postulacion.  
- `DELETE /postulaciones/:id` → Eliminar postulacion.  

---

## 🛠️ Instalación y ejecución

### Backend
```bash
cd backend
npm install
npm run dev
