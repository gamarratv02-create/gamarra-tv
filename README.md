# Gamarra TV

Portal inicial de noticias y televisión para Gamarra TV.

## Incluye
- Portada de noticias
- Carrusel/hero de noticias destacadas
- Categorías: Gamarra, Judicial, Deportes, Región y más
- Páginas individuales de noticias
- Sección de señal en vivo preparada para M3U8/HLS
- Diseño responsive para celular y computador

## Próxima etapa
Conectar Supabase para:
- Panel `/admin`
- Inicio de sesión
- Crear, editar y eliminar noticias
- Subir imágenes
- Categorías y etiquetas
- Noticias destacadas
- Base de datos real

## Despliegue
Este proyecto funciona como sitio estático y puede desplegarse directamente en Vercel.

## Banners de eventos
- Los banners de eventos y anuncios se administran desde `#/admin`, en la sección **Eventos y publicidad**.
- Para publicar un evento, registra el título, la URL pública del afiche, un enlace opcional y los detalles de fecha/lugar.
- Los banners activos aparecen en la página de inicio, debajo del encabezado y antes de las noticias destacadas, la televisión en vivo y las demás secciones.
- Esta función reutiliza la tabla existente `publicidad` en Supabase; no requiere una tabla nueva. La tabla debe tener `titulo`, `imagen_url`, `enlace_url`, `descripcion`, `activo`, `orden` y `created_at`.

## Actualización: Carnaval de Gamarra 2027 y señal de video en Radio

- Se agregó la sección **Carnaval de Gamarra 2027** al menú principal y al pie de página.
- La página especial incluye portada con el logo oficial suministrado, presentación, bloques temáticos, agenda en actualización, cobertura de Gamarra TV y enlaces a noticias, señal en vivo y contacto.
- La agenda indica expresamente que las fechas y actividades se publicarán cuando sean confirmadas; no se cargaron fechas inventadas.
- Se incorporó el reproductor de video OpenCaster `https://new.opencaster.com/player/embed?user=ENTREFAMOSOSTV` en la página de Radio. El reproductor de audio y la programación existentes se conservaron.
- Se añadió el archivo `carnaval-de-gamarra-2027.webp` y la regla de reescritura de Vercel para `/carnaval-gamarra-2027`.
