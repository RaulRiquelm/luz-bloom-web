# PLANIFICACIÓN – EVALUACIÓN 2

## Proyecto web Luz & Bloom

---

## 1. Objetivo del proyecto

Mejorar la presentación visual del sitio web Luz & Bloom mediante la implementación de hojas de estilo CSS externas, aplicando criterios de diseño, organización, distribución de elementos y adaptación a distintos dispositivos.

Se mantendrá la estructura, los contenidos y los requisitos desarrollados durante la Evaluación 1, incorporando una identidad visual coherente con la marca.

## 2. Alcance del trabajo

El desarrollo contempla:

- Implementación de hojas de estilo CSS externas.
- Definición de variables CSS para colores, tipografías y otros valores reutilizables.
- Aplicación de estilos globales.
- Diseño visual del encabezado, navegación y pie de página.
- Diseño de las secciones principales y tarjetas de productos.
- Aplicación del modelo de caja (_Box Model_).
- Distribución de elementos mediante Flexbox y Grid.
- Adaptación responsive.
- Revisión y corrección de inconsistencias visuales.

## 3. Organización del equipo y responsabilidades

| Integrante | Responsabilidad     | Actividades                                                |
| ---------- | ------------------- | ---------------------------------------------------------- |
| Raúl       | Líder e integración | Base CSS, contenido principal, responsive y revisión final |
| Franco     | Encabezado          | Diseño CSS del header y navegación                         |
| Constanza  | Pie de página       | Diseño CSS del footer                                      |

## 4. Organización de ramas Git

Se utilizará Git y GitHub para mantener el trabajo organizado, permitir el desarrollo paralelo y controlar la integración de los cambios.

| Rama                 | Responsable | Propósito                                |
| -------------------- | ----------- | ---------------------------------------- |
| `main`               | Raúl        | Rama principal con la versión estable    |
| `feature/css-base`   | Raúl        | Variables, tipografía y estilos globales |
| `feature/css-main`   | Raúl        | Estilos del contenido principal          |
| `feature/css-header` | Franco      | Estilos del encabezado y navegación      |
| `feature/css-footer` | Constanza   | Estilos del pie de página                |

### Criterio de creación de ramas

- Todas las ramas de trabajo se crearán desde la última versión actualizada de `main`.
- Cada integrante trabajará en su propia rama.
- No se realizarán modificaciones directamente sobre `main`.
- La rama `feature/css-main` se creará una vez que la base CSS haya sido integrada en `main`.
- Los cambios se integrarán mediante Pull Requests, previa revisión.

## 5. Estructura de archivos propuesta

Se utilizarán hojas de estilo independientes para distribuir el trabajo entre los integrantes y reducir conflictos durante la integración.

```text
luz-bloom-web/
│
├── assets/
│   └── img/
│
├── css/
│   ├── base.css
│   ├── main.css
│   ├── header.css
│   └── footer.css
│
├── index.html
├── PLANIFICACION.md
├── PLANIFICACION-EVALUACION-2.md
└── README.md
```

### Responsabilidad de cada archivo CSS

| Archivo      | Descripción                                                    |
| ------------ | -------------------------------------------------------------- |
| `base.css`   | Variables CSS, tipografía, estilos globales y reglas generales |
| `main.css`   | Contenido principal, secciones, tarjetas y distribución visual |
| `header.css` | Encabezado, logotipo y navegación                              |
| `footer.css` | Pie de página, contacto y redes sociales                       |

Los archivos CSS se vincularán desde `index.html` mediante etiquetas `<link>`, respetando un orden de carga que permita aplicar correctamente los estilos globales y específicos.

## 6. Metodología de trabajo

Se utilizará una metodología colaborativa basada en GitHub Projects y control de versiones mediante Git.

### Flujo de trabajo

1. Revisar y actualizar las tareas en GitHub Projects.
2. Crear o utilizar la rama correspondiente a cada actividad.
3. Realizar los cambios en los archivos asignados.
4. Guardar los avances mediante commits descriptivos.
5. Subir los cambios al repositorio remoto.
6. Crear un Pull Request hacia `main`.
7. Revisar el código y validar los cambios.
8. Aprobar y fusionar el Pull Request.
9. Actualizar las ramas de trabajo con los cambios integrados cuando sea necesario.

La rama `main` se mantendrá como versión estable del proyecto.

## 7. Planificación de actividades

| ID  | Actividad                                      | Responsable              | Rama                 |
| --- | ---------------------------------------------- | ------------------------ | -------------------- |
| #13 | Crear estructura base de CSS                   | Raúl                     | `feature/css-base`   |
| #14 | Definir variables CSS para identidad visual    | Raúl                     | `feature/css-base`   |
| #15 | Implementar estilos globales                   | Raúl                     | `feature/css-base`   |
| #16 | Aplicar estilos CSS al header y menú           | Franco                   | `feature/css-header` |
| #17 | Aplicar estilos al contenido principal         | Raúl                     | `feature/css-main`   |
| #18 | Aplicar estilos CSS al footer                  | Constanza                | `feature/css-footer` |
| #19 | Validar y ajustar diseño responsive            | Raúl, Franco y Constanza | Según sección        |
| #20 | Revisar y corregir inconsistencias CSS         | Raúl, Franco y Constanza | Según sección        |
| #21 | Integrar estilos CSS y realizar revisión final | Raúl, Franco y Constanza | `main`               |

## 8. Etapas de desarrollo

### Etapa 1: Planificación y preparación

- Revisar la estructura HTML existente.
- Definir la guía de estilo.
- Establecer la paleta de colores y tipografías.
- Crear la estructura de archivos CSS.
- Organizar las tareas y ramas de trabajo.

### Etapa 2: Desarrollo de estilos base

- Crear `base.css`.
- Definir variables CSS.
- Configurar tipografías.
- Establecer estilos generales para el sitio.
- Integrar los estilos base en el HTML.

### Etapa 3: Desarrollo visual por secciones

- Implementar los estilos del encabezado.
- Diseñar el contenido principal.
- Aplicar estilos al pie de página.
- Mantener coherencia visual entre las distintas secciones.

### Etapa 4: Diseño responsive

- Revisar el comportamiento del sitio en distintos tamaños de pantalla.
- Ajustar distribución, dimensiones y espaciados.
- Corregir problemas de visualización en dispositivos móviles.

### Etapa 5: Integración y validación

- Revisar los Pull Requests.
- Integrar los cambios en `main`.
- Comprobar que los archivos CSS estén correctamente vinculados.
- Validar la navegación y presentación general.
- Corregir inconsistencias y realizar pruebas finales.

## 9. Criterios de calidad

El resultado deberá cumplir con los siguientes aspectos:

- Correcta integración entre HTML y CSS.
- Uso apropiado de selectores y propiedades CSS.
- Aplicación del modelo de caja (_Box Model_).
- Distribución ordenada de los elementos.
- Coherencia en colores, tipografías y estilos.
- Continuidad de los requisitos de la Evaluación 1.
- Adaptación a diferentes tamaños de pantalla.
- Organización y legibilidad del código.

## 10. Entregables

- Proyecto web actualizado con HTML y CSS.
- Archivos CSS organizados y vinculados correctamente.
- Recursos gráficos organizados.
- Informe de mejoras realizadas.
- Capturas de pantalla del antes y después.
- Descripción de los aportes individuales de cada integrante.

## 11. Consideraciones finales

El equipo trabajará de manera coordinada, manteniendo responsabilidades claramente definidas y utilizando ramas independientes para cada área de desarrollo.

Raúl estará a cargo de la coordinación, revisión e integración de los cambios, procurando que todas las secciones mantengan una identidad visual uniforme y cumplan con los requerimientos establecidos para la Evaluación 2.
