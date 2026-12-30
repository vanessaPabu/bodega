// Conexión en tiempo de ejecución. Vacío = la app usa la del .env con que se compiló (Netlify, npm run dev).
// El contenedor (server/) responde este archivo con sus variables de entorno. Ver docs/despliegue.md.
window.APP_CONFIG = window.APP_CONFIG || {};
