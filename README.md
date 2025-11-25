Frontend - Sistema de Autenticación
======================================

Interfaz de usuario moderna y responsiva construida con React y Vite. Permite a los usuarios registrarse e iniciar sesión consumiendo la API del backend. Incluye manejo de estados de carga, validaciones y diseño con Tailwind CSS.

Imágenes
----------

Login
![Vista previa de Frontend - Sistema de Autenticación Login](assets/login-1.png)

![Vista previa de Frontend - Sistema de Autenticación Login Prueba](assets/login-2.png)


Registro
![Vista previa de Frontend - Sistema de Autenticación Register](assets/register-1.png)

![Vista previa de Frontend - Sistema de Autenticación Register Prueba](assets/register-2.png)

Tecnologías y Herramientas
------------------------------

*   **Framework:** React 19
    
*   **Build Tool:** Vite
    
*   **Estilos:** Tailwind CSS
    
*   **Http Client:** Fetch API (Nativo)
    
*   **Control de Estado:** React Hooks (useState, useEffect)
    

Instalación y Ejecución
--------------------------

1.  git clone cd frontend
    
2.  npm install
    
3.  \# URL Base para las peticiones de autenticación URL=http://localhost:3001/api/v1/auth/# URL Base para probar la conexión con el servidor URL=http://localhost:3001
    
4.  npm run dev
    

Funcionalidades
-----------------

*   ✅ **Toggle de Formularios:** Cambio suave entre Login y Registro sin recargar.
    
*   ✅ **Feedback Visual:** Mensajes de éxito (verde) y error (rojo) dinámicos.
    
*   ✅ **Loading State:** Deshabilitación de botones e indicadores de carga durante peticiones API.
    
*   ✅ **Persistencia:** Limpieza automática de formularios tras un registro exitoso.
    

Autor
--------

**Jonathan Cañola Salazar**

*   Estudiante Ingeniería de Software - Semestre V
    
*   Materia: Programación IV
    
*   Universidad: CIAF
    

📄 Licencia
-----------

Este proyecto está licenciado bajo la [Licencia MIT](LICENSE).