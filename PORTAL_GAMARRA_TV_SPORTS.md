# Portal Gamarra TV Sports

## Ruta
- URL pública prevista: `/gamarra-tv-sports`
- El enrutamiento de Vercel ya incluye esta ruta y la aplicación identifica el micrositio.

## Incluye
- Identidad visual propia de Gamarra TV Sports.
- Portada deportiva adaptable a móviles y computadores.
- Navegación a marcadores, noticias, deporte regional y agenda.
- Marcadores consultados desde los endpoints públicos de ESPN para fútbol (Inglaterra, España y Colombia), NBA y MLB. Los datos dependen de la cobertura y disponibilidad de ESPN; el portal no inventa marcadores cuando el servicio no entrega partidos.
- Noticias deportivas filtradas del contenido publicado en la tabla `noticias` de Supabase.
- Espacio para recibir información deportiva de clubes, deportistas y comunidad.
- Enlaces a calendarios externos por disciplina.

## Publicar en Vercel
1. Descomprimir el ZIP y abrir la carpeta `gamarra-tv-main`.
2. Reemplazar los archivos del repositorio GitHub por el contenido de esta carpeta, conservando las variables de entorno y configuración de Supabase ya existentes.
3. Hacer commit y push a la rama conectada a Vercel.
4. Esperar el despliegue y probar `https://gamarra-tv.vercel.app/gamarra-tv-sports`.

## Importante sobre los datos en vivo
El portal consume feeds públicos de ESPN desde el navegador. No requiere API key en esta primera versión, pero la disponibilidad, competiciones y cobertura regional dependen del proveedor. Para ampliar cobertura de ligas y disciplinas, usar posteriormente un proveedor deportivo con API key propia y límites/condiciones de uso conocidos. Los marcadores no deben presentarse como oficiales de Gamarra TV.

## Validación realizada
- Sintaxis de `app.js` comprobada con `node --check`.
- La ruta `/gamarra-tv-sports` y sus rewrites ya están configurados en `vercel.json`.
- Esta entrega no realiza el despliegue ni modifica el repositorio remoto; se debe publicar desde GitHub/Vercel.
