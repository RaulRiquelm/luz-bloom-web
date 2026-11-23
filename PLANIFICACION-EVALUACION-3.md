# PLANIFICACIÓN – EVALUACIÓN 3

## Proyecto web Luz & Bloom

---

## 1. Objetivo del proyecto

Continuar el desarrollo del sitio web Luz & Bloom, utilizando la estructura y el diseño creados durante las evaluaciones anteriores como base para desarrollar un template propio.

Se busca organizar y reutilizar los componentes existentes, integrando los contenidos y estilos desarrollados anteriormente e incorporando funcionalidades mediante JavaScript y eventos de usuario que permitan mejorar la interacción y experiencia de navegación.

## 2. Alcance del trabajo

El desarrollo contempla:

- Utilización del sitio Luz & Bloom como base para desarrollar un template propio.
- Organización y reutilización de la estructura HTML existente.
- Integración de los contenidos desarrollados en las Evaluaciones 1 y 2.
- Mantención de la identidad visual y los estilos CSS de la marca.
- Integración de los componentes del sitio: header, main y footer.
- Revisión de la estructura modular y la carga de componentes.
- Implementación de funcionalidades mediante JavaScript.
- Selección y manipulación básica de elementos del documento (DOM).
- Implementación y gestión de eventos de usuario.
- Validación del formulario de contacto.
- Integración de mensajes de contacto mediante WhatsApp.
- Revisión de la navegación y las interacciones del sitio.
- Pruebas de funcionamiento y visualización en distintos dispositivos.
- Elaboración del informe de migración e implementación.

## 3. Organización del equipo y responsabilidades

| Integrante | Responsabilidad         | Actividades                                                                                                          |
| ---------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Raúl       | Líder e integración     | Coordinación, organización del template propio, integración JavaScript, funcionalidades principales y revisión final |
| Franco     | Encabezado y navegación | Revisión del header, funcionamiento del menú responsive e interacciones de navegación                                |
| Constanza  | Pie de página           | Revisión del footer, enlaces de contacto y funcionamiento de sus elementos                                           |

Las actividades se desarrollarán de manera coordinada, procurando mantener la integración de los cambios y la continuidad del trabajo realizado en las evaluaciones anteriores.

## 4. Organización de ramas Git

Se utilizará Git y GitHub para mantener el trabajo organizado, permitir el desarrollo paralelo y controlar la integración de los cambios.

| Rama                      | Responsable | Propósito                                      |
| ------------------------- | ----------- | ---------------------------------------------- |
| `main`                    | Raúl        | Rama principal con la versión estable          |
| `feature/eva3-template`   | Raúl        | Organización e integración del template propio |
| `feature/eva3-javascript` | Raúl        | Funcionalidades e interacciones JavaScript     |
| `feature/eva3-header`     | Franco      | Ajustes e interacciones del encabezado         |
| `feature/eva3-footer`     | Constanza   | Revisión y ajustes del pie de página           |

### Criterio de creación de ramas

- Todas las ramas de trabajo se crearán desde la última versión actualizada de `main`.
- Cada integrante trabajará en su rama correspondiente.
- No se realizarán modificaciones directamente sobre `main`.
- Los cambios se integrarán mediante Pull Requests, previa revisión.
- Se evitarán modificaciones simultáneas sobre los mismos archivos para reducir conflictos.
- La rama `main` se mantendrá como versión estable del proyecto.

## 5. Estructura de archivos propuesta

Se mantendrá la estructura modular existente, procurando reutilizar los archivos y recursos desarrollados en las evaluaciones anteriores y organizar el sitio como un template propio.

```text
luz-bloom-web/
│
├── assets/
│   └── img/
│       └── webp/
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
├── planificacion-evaluacion-2.md
├── planificacion-evaluacion-3.md
└── README.md
```

### Responsabilidad de los archivos principales

| Archivo                  | Descripción                                                   |
| ------------------------ | ------------------------------------------------------------- |
| `index.html`             | Estructura principal y contenedores del sitio                 |
| `components/header.html` | Encabezado y navegación                                       |
| `components/main.html`   | Contenido principal y secciones del proyecto                  |
| `components/footer.html` | Pie de página e información de contacto                       |
| `js/main.js`             | Carga de componentes, navegación y funcionalidades JavaScript |
| `css/`                   | Hojas de estilo correspondientes a cada sección               |
| `css/animations.css`     | Animaciones y efectos de movimiento visual                    |

La estructura existente servirá como base para el template propio, permitiendo reutilizar sus componentes y estilos. Los archivos CSS y JavaScript se mantendrán organizados para facilitar futuras modificaciones.

## 6. Metodología de trabajo

Se utilizará una metodología colaborativa basada en GitHub Projects y control de versiones mediante Git.

### Flujo de trabajo

1. Revisar los requerimientos de la Evaluación 3.
2. Revisar la versión actual del sitio y los avances de las evaluaciones anteriores.
3. Organizar la estructura existente para utilizarla como template propio.
4. Actualizar las tareas en GitHub Projects.
5. Crear o utilizar la rama correspondiente a cada actividad.
6. Realizar los cambios en los archivos asignados.
7. Guardar los avances mediante commits descriptivos.
8. Subir los cambios al repositorio remoto.
9. Crear un Pull Request hacia `main`.
10. Revisar el código y validar las funcionalidades incorporadas.
11. Aprobar y fusionar los cambios.
12. Actualizar las ramas de trabajo cuando sea necesario.
13. Realizar las pruebas finales y preparar los entregables.

## 7. Planificación de actividades

| ID  | Actividad                                                        | Responsable              | Rama                      |
| --- | ---------------------------------------------------------------- | ------------------------ | ------------------------- |
| #22 | Revisar los requerimientos de la Evaluación 3                    | Raúl, Franco y Constanza | `main`                    |
| #23 | Revisar la estructura y funcionalidades actuales del sitio       | Raúl                     | `feature/eva3-template`   |
| #24 | Organizar el sitio existente como template propio                | Raúl                     | `feature/eva3-template`   |
| #25 | Verificar la reutilización e integración de los componentes HTML | Raúl                     | `feature/eva3-template`   |
| #26 | Revisar y ajustar las funcionalidades JavaScript existentes      | Raúl                     | `feature/eva3-javascript` |
| #27 | Verificar la validación del formulario de contacto               | Raúl                     | `feature/eva3-javascript` |
| #28 | Verificar la generación del mensaje de WhatsApp                  | Raúl                     | `feature/eva3-javascript` |
| #29 | Revisar los eventos de usuario y la manipulación del DOM         | Raúl                     | `feature/eva3-javascript` |
| #30 | Revisar el menú responsive y sus interacciones                   | Franco                   | `feature/eva3-header`     |
| #31 | Revisar los enlaces y elementos interactivos del footer          | Constanza                | `feature/eva3-footer`     |
| #32 | Verificar la integración entre HTML, CSS y JavaScript            | Raúl, Franco y Constanza | Según sección             |
| #33 | Realizar pruebas de funcionamiento y responsividad               | Raúl, Franco y Constanza | Según sección             |
| #34 | Corregir errores detectados durante las pruebas                  | Según asignación         | Según sección             |
| #35 | Elaborar el informe de migración e implementación                | Raúl, Franco y Constanza | `main`                    |
| #36 | Documentar los aportes individuales                              | Raúl, Franco y Constanza | `main`                    |
| #37 | Realizar la integración y revisión final del proyecto            | Raúl, Franco y Constanza | `main`                    |

Los identificadores son una propuesta de continuidad respecto de la numeración utilizada en la planificación anterior. Se deberán ajustar si los números ya están ocupados en GitHub Projects.

## 8. Etapas de desarrollo

### Etapa 1: Revisión y preparación

- Revisar los requerimientos de la Evaluación 3.
- Revisar el sitio desarrollado en las evaluaciones anteriores.
- Identificar los elementos que deben mantenerse y los que requieren ajustes.
- Revisar la estructura modular y la organización de los archivos.
- Distribuir las actividades entre los integrantes.

### Etapa 2: Organización del template propio

- Utilizar el sitio Luz & Bloom como base para el template.
- Organizar la estructura general del proyecto.
- Revisar los componentes HTML existentes.
- Verificar la reutilización del header, main y footer.
- Comprobar la correcta vinculación de las hojas de estilo.
- Mantener la identidad visual y los contenidos desarrollados anteriormente.
- Corregir problemas de estructura o presentación detectados durante la integración.

### Etapa 3: Implementación de funcionalidades JavaScript

- Revisar el código JavaScript existente.
- Verificar la manipulación de elementos del documento (DOM).
- Revisar la validación del formulario de contacto.
- Comprobar la generación del mensaje de WhatsApp.
- Verificar el funcionamiento del menú responsive.
- Revisar los eventos de usuario utilizados, como `click` y `submit`.
- Incorporar o ajustar funcionalidades adicionales si es necesario para cumplir los requerimientos.

### Etapa 4: Integración de interacciones

- Comprobar que las funcionalidades JavaScript interactúen correctamente con los elementos HTML.
- Verificar el comportamiento de los botones y enlaces.
- Revisar la navegación entre las distintas secciones.
- Comprobar que los formularios y mensajes de contacto funcionen correctamente.
- Corregir errores de interacción.

### Etapa 5: Pruebas y validación

- Probar el sitio en distintos tamaños de pantalla.
- Verificar el funcionamiento del menú y la navegación.
- Comprobar el envío y validación del formulario.
- Revisar los enlaces de contacto.
- Detectar y corregir errores de funcionamiento.
- Verificar que los cambios no afecten la presentación visual del sitio.

### Etapa 6: Documentación y entrega

- Documentar la organización y utilización del template propio.
- Describir las funcionalidades JavaScript implementadas.
- Identificar los eventos utilizados.
- Registrar las pruebas realizadas y los problemas encontrados.
- Describir los aportes individuales de cada integrante.
- Revisar el proyecto completo.
- Preparar los archivos para su entrega en Blackboard.

## 9. Criterios de calidad

El resultado deberá cumplir con los siguientes aspectos:

- Utilización del sitio Luz & Bloom como base para desarrollar un template propio.
- Correcta organización y reutilización de los componentes existentes.
- Integración de los contenidos desarrollados en las evaluaciones anteriores.
- Mantención de la identidad visual y presentación del sitio.
- Implementación de al menos dos funcionalidades mediante JavaScript.
- Implementación funcional de al menos un evento de usuario.
- Correcta interacción entre JavaScript y los elementos HTML.
- Funcionamiento adecuado de la navegación y los formularios.
- Adaptación a diferentes tamaños de pantalla.
- Código organizado y legible.
- Pruebas de funcionamiento y corrección de errores relevantes.
- Documentación de las decisiones técnicas y los aportes individuales.

## 10. Entregables

- Proyecto web completo con HTML, CSS, JavaScript, imágenes y demás recursos.
- Informe de migración e implementación.
- Descripción de la organización y utilización del template propio.
- Documentación de las funcionalidades JavaScript y eventos utilizados.
- Registro de las pruebas realizadas y problemas encontrados.
- Descripción de los aportes individuales de cada integrante.

Ambos entregables deberán estar preparados para su carga en Blackboard, de acuerdo con las instrucciones de la evaluación.

## 11. Consideraciones finales

El equipo continuará trabajando sobre el sitio web desarrollado durante las evaluaciones anteriores, utilizándolo como base para construir un template propio, según lo indicado por la profesora.

Se priorizará la reutilización de la estructura, los componentes y los estilos existentes, evitando rehacer elementos que ya se encuentran implementados.

Raúl estará a cargo de la coordinación, revisión e integración de los cambios, mientras que Franco y Constanza apoyarán en la revisión de sus respectivas secciones.

El objetivo será completar los requerimientos de la Evaluación 3, asegurando que el sitio Luz & Bloom mantenga su identidad visual y que las funcionalidades JavaScript mejoren la interacción y experiencia de los usuarios.
