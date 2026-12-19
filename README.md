# Trazo a escala

Herramienta para pasar diseños a escala en rótulos y murales: un lienzo con las medidas de la pared, guías que escriben solas su distancia desde la esquina superior izquierda, cuadrícula, notas y hojas para imprimir en un solo PDF.

Es una app web instalable (PWA): funciona en el celular y en la compu, se puede agregar a la pantalla de inicio y trabaja sin internet. No usa servidor ni base de datos; los proyectos se guardan en cada dispositivo.

## Funciones

- Lienzo con medida real (cm o m) o cuadrícula provisional que después se escala a la medida de la pared.
- Guías horizontales y verticales con medida automática, imán, distancias entre guías; se pueden ocultar o bloquear sin afectar la imagen ni los textos.
- Imagen deformable (ancho y alto libres, o estirada a todo el lienzo).
- Textos del diseño con medida real (ancho y alto de letra en cm), deformables para alargarlos o ensancharlos; fuentes equivalentes a Arial, Arial Black, Times New Roman, Courier New e Impact, con negrita y cursiva.
- Colores personalizables para líneas guía, números y distancias.
- Notas, zoom y desplazamiento (pellizco en el celular).
- Exportar en PNG o PDF: lienzo completo o una sección ampliada, en carta, oficio, doble carta o A4.
- Hojas: cada exportación se guarda para ordenarla, girarla y juntarla en un PDF de varias páginas.
- Compartir directo a WhatsApp desde el celular.
- Guardar y abrir proyectos como archivo `.json` para pasarlos entre dispositivos.

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta a la rama `main` del repositorio (con `index.html` en la raíz).
2. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)` → **Save**.
3. En uno o dos minutos queda en `https://<usuario>.github.io/<repositorio>/`.

## Publicar una actualización

1. Cambia los archivos.
2. En `sw.js`, sube el número de `VERSION` (por ejemplo `trazo-v2`). Si no, los teléfonos seguirán mostrando la versión guardada.
3. Sube los cambios. La app se actualiza la siguiente vez que se abre con internet.

## Probar en la compu

```bash
python3 -m http.server 8000
```

Y abre `http://localhost:8000`. (El modo sin internet necesita `http://`, no funciona abriendo el archivo directo.)

## Estructura

```
index.html             La app completa (estilos y código incluidos)
sw.js                  Caché para uso sin internet
manifest.webmanifest   Nombre, íconos y colores para instalarla
vendor/                jsPDF 2.5.1 (genera los PDF)
fonts/                 Archivo (tipografía)
icons/                 Íconos de la app
```

## Licencias de terceros

- [jsPDF](https://github.com/parallax/jsPDF) — MIT, ver `vendor/jspdf-LICENSE.txt`.
- [Archivo](https://fonts.google.com/specimen/Archivo) — SIL Open Font License 1.1, ver `fonts/OFL.txt`.
- Fuentes para los textos, todas SIL Open Font License 1.1 (licencias en `fonts/`): [Arimo](https://fonts.google.com/specimen/Arimo) (en lugar de Arial), [Tinos](https://fonts.google.com/specimen/Tinos) (Times New Roman), [Cousine](https://fonts.google.com/specimen/Cousine) (Courier New), [Archivo Black](https://fonts.google.com/specimen/Archivo+Black) (Arial Black) y [Anton](https://fonts.google.com/specimen/Anton) (Impact).
