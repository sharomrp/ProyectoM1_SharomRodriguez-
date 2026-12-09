# Generador de Paletas — Proyecto Integrador M1

Aplicación web interactiva desarrollada con **HTML, CSS y JavaScript vanilla** para generar paletas de colores aleatorias, alternar formatos (`HEX` y `HSL`), elegir el tamaño de la paleta (`6`, `8` o `9` colores), bloquear colores individuales, copiar códigos al portapapeles con notificación visual y guardar paletas favoritas en `localStorage`, adaptando el fondo de la interfaz según el mes del año.

## Demo en vivo
- **GitHub Pages:** `https://sharomrp.github.io/ProyectoM1_SharomRodriguez-/` 

## Funcionalidades principales
- **Generación dinámica de paletas:** Crea tarjetas de color en tiempo real según la cantidad seleccionada (`6`, `8` o `9` colores).
- **Formatos HEX y HSL:** Permite alternar entre formato hexadecimal y HSL (con conversión automática a HEX para copiar), ajustando el color del texto según el contraste de luminancia.
- **Bloqueo de colores:** Cada tarjeta incluye un botón de candado para conservar los colores que deseas mantener al generar nuevos colores aleatorios.
- **Copia rápida y toast:** Al hacer clic en una tarjeta se copia el código al portapapeles y se muestra un aviso temporal (`toast`).
- **Paletas favoritas (`localStorage`):** Guarda y renderiza paletas seleccionadas para recuperarlas entre sesiones.
- **Temas estacionales automáticos:** Cambia el estilo del fondo según el mes actual del calendario (incluyendo temáticas estacionales y patrones SVG).

## Decisiones técnicas y mejoras realizadas
- **Cálculo de contraste de texto (`obtenerColorTextoContraste`):** Se calcula la luminancia relativa del color de fondo para asignar texto oscuro o claro legible sobre cualquier tono generado.
- **Conservación de estado al regenerar:** Antes de limpiar el contenedor `.paleta`, se lee el estado de bloqueo (`data-bloqueado`) y el color de cada tarjeta previa para mantener bloqueadas las seleccionadas y regenerar solo las libres.
- **Prevención de propagación en el candado:** Se utiliza `evento.stopPropagation()` en el botón de bloqueo para que bloquear o desbloquear un color no dispare por accidente la copia al portapapeles.
- **Diseño adaptable y pie de página:** Se amplió el ancho máximo del contenedor con un tono pastel suave y se incorporó un `<footer>` al final de la vista.

## Cómo ejecutar el proyecto localmente
1. Clona o descarga este repositorio en tu computadora:
   ```bash
   git clone [https://sharomrp.github.io/ProyectoM1_SharomRodriguez-/](https://sharomrp.github.io/ProyectoM1_SharomRodriguez-/)
   ```
2. Entra en la carpeta del proyecto.
3. Abre `index.html` directamente en tu navegador (o usa la extensión **Live Server** en Visual Studio Code).

## Despliegue en GitHub Pages
1. Sube todos los archivos del proyecto a la rama principal (`main`) de tu repositorio en GitHub.
2. Ve a **Settings > Pages** en el repositorio.
3. En **Build and deployment > Branch**, selecciona `main` y la carpeta `/(root)`, luego guarda.
4. Espera unos minutos hasta que GitHub muestre la URL pública de la demo.

## Capturas y documentación del uso de IA
- **Capturas / flujo de la app:** *(Agrega aquí tus capturas de pantalla o GIF del generador, bloqueo de colores, favoritos y temas estacionales)*.
- **Uso de IA:** *(Documenta aquí los prompts clave utilizados durante el desarrollo y el resultado obtenido junto con sus capturas correspondientes)*.

## Capturas y proceso con IA

### Primer prompt
![Primer prompt](capturas/primer%20prompt.1.jpg)

El primer paso fue hacer el primer prompt para pedirle a la IA que me ayudara con este proyecto como si no tuviera ningún conocimiento y me explicara de forma muy detallada.

### CSS
![CSS](capturas/CSS.2.jpg)

Después de tener la estructura HTML empezada continué con CSS y la IA empezó explicandome qué es y para qué.

### Consigna
![Consigna](capturas/consigna.3.jpg)

Le enseñé a la IA la consigna para que tuviera más claro lo que necesitaba y quería alcanzar. 

### Primera revisión
![Primera revisión](capturas/primera%20revisión.4.jpg)

 Le mostré a la IA el avance que tenía para que me ayudara por si debía corregir algo, cambié lo que me sugirió, lo revisé y me gustó el resultado.

### Paso 7A
![Paso 7A](capturas/paso%207A.5.jpg)

A veces no entendía algunos pasos que me daba luego lo revisabamos, volvía a explicarme cada paso y lo corregíamos juntos.

### Título
![título](capturas/título.6.jpg)

Me di cuenta que al hacer un cambio se borró el titulo, tuvimos que revisarlo nuevamente y corregirlo para dejarlo como yo quería en un principio.

### Paletas favoritas
![Paletas favoritas](capturas/paletas%20favoritas.7.jpg)

Le pedí que me hiciera el botón de paletas favoritas, me dió el código, lo revisé, lo pegué y luego confirmé en el navegador que funcionara correctamente.

### Segunda revisión
![Segunda revisión](capturas/segunda%20revisión.8.jpg)

Hicimos un resumen del avance que se tenía hasa este punto, se probó en el navegador si todos los botones funcionaban correctamente o si había que hacer alguna corrección.

### Temporada año
![Temporada año](capturas/temporada%20año.jpg)
![temporadas](capturas/temporadas.10.jpg)

Quise que el fondo de la página fuera temático, por ejemplo, según la temporada y la estación del año.

### final

Por último se confirmó que todo funcionara de forma correcta y se dió por finalizado.