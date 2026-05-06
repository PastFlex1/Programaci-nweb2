# 📦 MiInventarioExpress

MiInventarioExpress es una aplicación web Full-Stack desarrollada con Node.js, Express y MongoDB. Está diseñada para gestionar un inventario de productos de forma segura, incluyendo subida de imágenes, autenticación de usuarios y comunicación en tiempo real.

## 🚀 Características Principales

*   **Autenticación Segura**: Sistema de Login, Registro y Logout utilizando `express-session` para el manejo de sesiones y `bcrypt` para el cifrado de contraseñas.
*   **CRUD de Productos**: Crea, lee, actualiza y elimina productos del inventario de forma dinámica.
*   **Gestión de Imágenes**: Integración con `Multer` para permitir la subida de imágenes de productos, con validación estricta de formato (solo imágenes) y tamaño máximo (2MB).
*   **Chat en Tiempo Real**: Módulo de chat global utilizando `Socket.io` exclusivo para usuarios autenticados, donde cada mensaje se firma automáticamente con el nombre del usuario real.
*   **Validaciones Robustas**: Uso de `express-validator` para garantizar que los datos ingresados en los formularios (como precios positivos, correos válidos y contraseñas seguras) sean correctos antes de llegar a la base de datos.
*   **Interfaz Premium**: Diseño visual moderno construido con el motor de plantillas **Handlebars (`.hbs`)**. Incluye efectos de *Glassmorphism*, sistema de modales interactivos personalizados (sin alertas feas de JS) y diseño completamente responsivo.

## 🛠️ Tecnologías Utilizadas

*   **Backend**: Node.js, Express.js
*   **Base de Datos**: MongoDB, Mongoose
*   **Frontend**: Handlebars (HBS), HTML5, CSS3, Vanilla JavaScript
*   **WebSockets**: Socket.io
*   **Seguridad y Sesiones**: express-session, bcrypt
*   **Validación de Datos**: express-validator
*   **Manejo de Archivos**: Multer

## 📦 Instalación y Configuración

1.  **Clonar el repositorio** (o descargar el código fuente).
2.  **Instalar dependencias**:
    Abre tu terminal en la carpeta del proyecto y ejecuta:
    ```bash
    npm install
    ```
3.  **Configurar Variables de Entorno**:
    Asegúrate de tener un archivo `.env` en la raíz del proyecto con la siguiente configuración:
    ```env
    PORT=3000
    MONGO_URI=mongodb://localhost:27017/proyecto_final_db_v2
    SESSION_SECRET=tu_secreto_super_seguro
    ```
    *Nota: Debes tener MongoDB ejecutándose localmente en tu máquina.*

4.  **Iniciar el Servidor**:
    Para entorno de desarrollo (con recarga automática):
    ```bash
    npm run dev
    ```
    Para producción:
    ```bash
    npm start
    ```

5.  **Abrir la aplicación**:
    Abre tu navegador web y visita: `http://localhost:3000`

## 🧪 Cómo probar la API en Postman

Si deseas probar la API directamente (sin usar la interfaz visual), debes simular una sesión de navegador:

1.  **Hacer Login**: Realiza una petición `POST` a `http://localhost:3000/login` usando `x-www-form-urlencoded` con `email` y `password`. Postman guardará tu sesión.
2.  **Operaciones CRUD**:
    *   **GET** `/api/productos` (Listar productos)
    *   **POST** `/api/productos` (Crear producto usando `form-data` para enviar la `imagen`)
    *   **DELETE** `/api/productos/:id` (Eliminar producto)

## 📁 Estructura del Proyecto

*   `/controllers`: Contiene la lógica de negocio (CRUD de productos, Login/Registro).
*   `/models`: Esquemas de base de datos de Mongoose (Producto, Usuario, Mensaje).
*   `/routes`: Definición de los endpoints de la API y vistas.
*   `/middlewares`: Filtros de seguridad (protección de rutas), configuración de Multer y reglas de validación.
*   `/views`: Plantillas visuales en Handlebars (`.hbs`).
*   `/public`: Archivos estáticos accesibles públicamente (CSS, JS del cliente).
*   `/uploads`: Carpeta donde se almacenan físicamente las imágenes subidas por los usuarios.

---
*Desarrollado para la Tarea de Unidad 2 de Programación Web.*
