# Parfum Studio — despliegue en Vercel + TiDB Cloud

## Esta versión
- Conserva el catálogo existente en `test.productos` (38 registros informados por el propietario).
- No crea, modifica ni elimina tablas de TiDB.
- No incluye rutas ni funciones de reseñas: no requiere la tabla `resenas`.
- Sirve el frontend desde `public/` y expone el backend Express desde `api/[...route].js`.
- Las imágenes nuevas se siguen subiendo a Cloudinary.

## Antes de desplegar
1. Subir esta carpeta a un repositorio GitHub nuevo o actualizar el repositorio de trabajo.
2. Importar el repositorio en Vercel.
3. En Vercel, configurar las variables de entorno indicadas abajo para Production, Preview y Development según corresponda.
4. Desplegar.

## Variables de entorno en Vercel
- `NODE_ENV` = `production`
- `ADMIN_SECRET_KEY` = secreto aleatorio nuevo, mínimo 24 caracteres (no reutilizar claves antiguas)
- `SESSION_SECRET` = otro secreto aleatorio largo
- `DB_HOST` = endpoint hostname de TiDB Cloud, sin `https://`
- `DB_PORT` = `4000` (usar el puerto que muestre Connect si fuera distinto)
- `DB_USER` = usuario mostrado por TiDB Cloud Connect
- `DB_PASSWORD` = contraseña de TiDB Cloud
- `DB_NAME` = `test`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` = credenciales de Cloudinary

El backend activa TLS automáticamente cuando `DB_HOST` es remoto. No agregues `DB_SSL=false`.

## Comprobaciones
Después del deploy:
- Abrir `https://TU-DOMINIO/api/health` y comprobar `{ "ok": true, "database": "connected" }`.
- Abrir `https://TU-DOMINIO/api/productos` y comprobar que devuelve los productos.
- Abrir el dominio raíz para la tienda y `/admin.html` para el panel.

## Importante sobre imágenes en el panel
Vercel limita el tamaño de las solicitudes a sus funciones. La subida de varias imágenes grandes puede superar el límite de la plataforma aunque la aplicación admita archivos individuales de hasta 5 MB. Para un uso intensivo, conviene pasar a una subida directa y firmada desde el navegador a Cloudinary.

## Seguridad
- No subir `backend/.env` ni credenciales a GitHub.
- El ZIP preparado excluye `backend/.env`, `.git` y el ZIP anidado.
- Si alguna credencial real estuvo en el historial de Git, rotarla en el proveedor.
- No compartir capturas que muestren la contraseña de TiDB o secretos de Cloudinary.

## Base de datos
No importar un SQL nuevo sobre la base actual. La aplicación utiliza la tabla existente `test.productos`. Las reseñas se dejaron fuera de esta versión.
