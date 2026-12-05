# RSS general de Gamarra TV

Se agregó un único feed RSS para todas las noticias publicadas, sin separar por categorías.

## Dirección pública

https://gamarra-tv.vercel.app/rss.xml

## Archivos agregados o modificados

- `api/rss.js`: consulta todas las filas de `noticias` con `publicada = true` en Supabase, paginando en bloques de 1.000 registros para no quedarse únicamente con las noticias recientes.
- `vercel.json`: reescribe `/rss.xml` hacia la función `/api/rss`.
- `index.html`: declara el feed RSS para que navegadores y lectores puedan detectarlo automáticamente.

## Publicación

1. Descomprime este ZIP.
2. Sube el contenido actualizado al repositorio conectado con Vercel (conservando el resto de archivos del proyecto).
3. Espera a que Vercel termine el despliegue.
4. Abre `https://gamarra-tv.vercel.app/rss.xml`.

El feed solo incluye noticias cuyo campo `publicada` sea `true`. Se vuelve a consultar Supabase al solicitar el RSS; Vercel puede mantener la respuesta en caché hasta 5 minutos.

## Nota

La función usa la misma URL de Supabase y la clave publicable que ya están presentes en el proyecto. No requiere crear tablas ni ejecutar SQL adicional.
