# El taller de Sonia

Herramientas de fotos, PDF y archivos que funcionan en el navegador,
sin subir tus archivos a ningún servidor.

Enlace: https://hugh0ah.github.io/para-sonia/

## Ponerlo como app en el móvil

- Android (Chrome): abre el enlace, menú ⋮, «Instalar aplicación» o «Añadir a pantalla de inicio».
- iPhone (Safari): abre el enlace, botón Compartir, «Añadir a pantalla de inicio».

## Cómo está montado

`index.html` carga la interfaz y los módulos compartidos de `recursos/`. Las luces, los códecs de imagen y el visor PDF se ejecutan por separado. La aplicación guarda esos módulos al instalarse para poder abrirlos también sin conexión.

Los modelos de IA van aparte en `modelos/` y cada uno se descarga solo la
primera vez que se usa su herramienta; después queda guardado en el navegador. Las fotos y los archivos
no salen del dispositivo.

Licencias de programas y modelos: [LICENCIAS.md](LICENCIAS.md).
