# Luz & Bloom

Sitio web de un emprendimiento artesanal dedicado a la elaboración de velas, jabones y sales de baño, inspirado en la naturaleza, el bienestar y el autocuidado.

## Descripción del proyecto

Este proyecto consiste en el desarrollo de un sitio web para Luz & Bloom, como parte de las evaluaciones de la asignatura Diseño Web de IPLACEX.

El sitio busca presentar el emprendimiento, sus productos, materias primas e información de contacto mediante una experiencia de navegación clara, organizada y adaptable a distintos dispositivos.

## Objetivo

Desarrollar un sitio web utilizando HTML5, CSS3 y JavaScript, aplicando buenas prácticas de organización, diseño, accesibilidad y programación, junto con herramientas de control de versiones para facilitar el trabajo colaborativo.

## Contenido del sitio

El sitio se organiza en tres secciones principales:

- **Header:** logotipo, navegación principal y menú responsive con botón hamburguesa para dispositivos móviles.
- **Main:** presentación del emprendimiento, información de la marca, misión, visión, ingredientes y catálogo de productos.
- **Footer:** información corporativa, materias primas naturales, contacto y acceso a WhatsApp.

## Funcionalidades implementadas

- Carga modular de componentes HTML mediante JavaScript.
- Navegación entre las distintas secciones del sitio.
- Menú hamburguesa responsive para dispositivos móviles.
- Adaptación del diseño a diferentes tamaños de pantalla.
- Animaciones de aparición de elementos mediante Scroll Reveal.
- Efectos de interacción y transiciones visuales.
- Validación personalizada del formulario de contacto.
- Generación de mensajes personalizados para contactar mediante WhatsApp.
- Consideraciones de accesibilidad y preferencias de movimiento reducido (`prefers-reduced-motion`).

## Tecnologías utilizadas

- **HTML5:** estructura y organización semántica del contenido.
- **CSS3:** estilos, diseño responsive, animaciones y efectos visuales.
- **JavaScript:** carga de componentes, navegación, interacciones y validación de formularios.
- **Git:** control de versiones.
- **GitHub:** almacenamiento del repositorio y trabajo colaborativo.
- **Visual Studio Code:** entorno de desarrollo.

## Identidad visual

El diseño utiliza una paleta de colores inspirada en elementos naturales, manteniendo una estética cálida y coherente con la identidad del emprendimiento.

| Color    | Código    |
| -------- | --------- |
| Crema    | `#f7efe4` |
| Arena    | `#e8d9c3` |
| Caramelo | `#c08a4b` |
| Marrón   | `#7a4b2e` |
| Cacao    | `#4a2c1a` |
| Salvia   | `#6b7345` |

Se utilizan las tipografías Lato y Playfair Display para combinar legibilidad y una apariencia elegante.

## Estructura del proyecto

El proyecto utiliza una organización modular, separando los componentes HTML, las hojas de estilo, los scripts y los recursos gráficos.

```text
luz-bloom-web/
│
├── assets/
│   └── img/
│       └── webp/
│           ├── banner-principal.webp
│           ├── logo-luz-bloom.webp
│           └── imágenes de productos
│
├── components/
│   ├── header.html
│   ├── main.html
│   └── footer.html
│
├── css/
│   ├── base.css
│   ├── header.css
│   ├── main.css
│   ├── footer.css
│   └── animations.css
│
├── js/
│   └── main.js
│
├── index.html
├── PLANIFICACION.md
├── PLANIFICACION-EVALUACION-2.md
├── PLANIFICACION-EVALUACION-3.md
└── README.md
```

### Descripción de los archivos y carpetas

- **`index.html`:** contiene la estructura principal y los contenedores donde se cargan los componentes.
- **`components/`:** almacena las secciones HTML independientes del sitio.
- **`css/`:** contiene los estilos generales y específicos de cada sección, además de las animaciones.
- **`js/main.js`:** administra la carga de componentes, navegación, animaciones y validación del formulario.
- **`assets/img/`:** almacena las imágenes y recursos gráficos utilizados en el sitio.
- **`PLANIFICACION.md`:** documenta la organización y planificación del trabajo del equipo.
- **`README.md`:** presenta la información general y técnica del proyecto.

## Trabajo colaborativo

El equipo distribuyó inicialmente el desarrollo en tres secciones principales:

- **Header:** Franco Pinto.
- **Main:** Raúl Riquelme.
- **Footer:** Constanza Angels.

Se utilizaron ramas de Git para trabajar de manera independiente, facilitando la revisión e integración de los cambios en la rama principal (`main`).

El equipo utiliza GitHub para mantener el código actualizado y organizar las contribuciones de cada integrante.

## Cómo visualizar el proyecto

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/RaulRiquelm/luz-bloom-web.git
   ```

2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Ejecutar el proyecto mediante una extensión como **Live Server**.
4. Abrir la dirección local proporcionada por Live Server en el navegador.

Se recomienda utilizar un servidor local debido a que los componentes HTML se cargan dinámicamente mediante JavaScript.

## Estado del proyecto

Proyecto en desarrollo, con estructura HTML modular, estilos CSS, diseño responsive y funcionalidades JavaScript implementadas.

Se continúa trabajando en mejoras visuales, accesibilidad, pruebas de funcionamiento y ajustes generales para mantener una experiencia de navegación coherente en todos los dispositivos.
