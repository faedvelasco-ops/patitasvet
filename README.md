# 🐾 PatitasVet

Aplicación web para la gestión de una clínica veterinaria: registro de mascotas, agenda de citas, control de vacunas y catálogo de servicios.

Proyecto final de **Desarrollo de Aplicaciones Web en la Nube y Móviles** (CUCEI, Universidad de Guadalajara), desarrollado con apoyo de Inteligencia Artificial.

- **Sitio publicado:** https://faedvelasco-ops.github.io/patitasvet/
- **Repositorio:** https://github.com/faedvelasco-ops/patitasvet

![Inicio de PatitasVet](docs/capturas/laptop_01_inicio.png)

## Equipo

**Changarritos Estudio**

| Integrante | Rol |
|---|---|
| Faed Federico Velasco Mero | Líder técnico y repositorio, frontend y pantallas, funcionalidad y lógica, UI, README y evidencias (equipo de un integrante) |

- **Materia:** Desarrollo de Aplicaciones Web en la Nube y Móviles
- **Profesor:** Mtro. Zeus Cobián
- **Calendario:** 2026B

## Problema que resuelve

En muchas clínicas veterinarias pequeñas, los expedientes, las citas y las cartillas de vacunación se llevan en libretas u hojas sueltas. Eso provoca citas empalmadas, vacunas que se vencen sin que nadie avise al dueño y tiempo perdido buscando los datos de una mascota.

PatitasVet concentra esa información en una sola aplicación: cada mascota tiene su expediente con vacunas e historial, la agenda solo permite horarios libres y el panel de inicio avisa qué vacunas están vencidas o por vencer.

## Funcionalidades

| Pantalla | Qué hace |
|---|---|
| **Inicio (dashboard)** | Resumen con total de mascotas, citas de hoy, vacunas por atender y servicios; agenda del día y de los próximos días; alertas de vacunación; accesos rápidos. |
| **Mascotas** | Listado con búsqueda por nombre, dueño o raza y filtro por especie. |
| **Registrar / editar mascota** | Formulario con validación (campos obligatorios, fecha no futura, peso válido, teléfono de 10 dígitos). |
| **Detalle de mascota** | Datos, edad calculada, notas médicas, cartilla de vacunación con estado, historial de citas. Permite editar, eliminar, agendar cita y registrar vacuna. |
| **Citas** | Pestañas Próximas, Historial y Todas; marcar citas como completadas o canceladas. |
| **Agendar cita** | Formulario de mascota, servicio, veterinario, fecha, horario y motivo. Solo muestra horarios libres y bloquea horas pasadas u ocupadas. Pantalla de confirmación. |
| **Vacunas** | Control general con resumen por estado (Vencida, Por vencer en 30 días o menos, Al día), filtro y botón para agendar la vacuna. |
| **Servicios** | Catálogo con precio y duración, equipo de veterinarios, horario y opción para restaurar los datos de ejemplo. |
| **Pie de página** | Equipo, integrantes, materia, profesor, centro universitario y calendario. |

Los datos se guardan en el almacenamiento local del navegador (`localStorage`), así que se conservan al recargar la página. La app arranca con datos de ejemplo cuyas fechas se calculan a partir del día actual, para que siempre haya citas próximas y vacunas por vencer.

La interfaz es responsiva: barra lateral en computadora y barra inferior tipo app en celular.

## Tecnologías

| Parte | Tecnología |
|---|---|
| Interfaz | React 19 |
| Herramienta de construcción | Vite |
| Navegación | React Router (HashRouter) |
| Estado global | Context API de React |
| Persistencia | localStorage del navegador |
| Estilos | CSS propio, diseño responsivo |
| Control de versiones | Git y GitHub |
| Despliegue | GitHub Pages (rama gh-pages) |
| Pruebas de flujo y capturas | Playwright |

## Uso de Inteligencia Artificial

La aplicación se desarrolló con **Claude** (Anthropic) como asistente de programación, igual que en la Práctica 8.

**Prompt inicial (resumen):** se le entregaron a la IA las instrucciones completas del proyecto final y se definieron tres decisiones: tema de veterinaria, aplicación web con React + Vite y equipo de un integrante. A partir de eso, la IA propuso las pantallas, generó el código por módulos y fue probando cada parte.

**Iteraciones y mejoras:**

1. La IA generó la estructura (datos de ejemplo, estado global, pantallas y estilos) y compiló el proyecto sin errores.
2. Se probaron todas las pantallas con capturas automáticas en laptop (1440 × 900) y celular (390 × 844). En celular, la tabla de vacunas partía la columna "Próxima dosis" en tres pedazos; se corrigió agrupando el contenido de la celda.
3. En el inicio en celular, las tarjetas de resumen se salían del borde de la pantalla; se ajustaron márgenes, tamaños e íconos.
4. Se ejecutó un recorrido automático completo (registrar mascota, registrar vacuna, agendar cita, completar cita, filtros) que verifica cada paso; el mismo recorrido se grabó como video de evidencia.
5. El diagrama de pantallas tuvo tres versiones: en las primeras, un cuadro tapaba varias flechas y la flecha "Ver mis citas" cruzaba otro módulo; se reacomodó hasta que todas las conexiones quedaron visibles.

## Estructura del proyecto

```
patitasvet/
├── docs/
│   ├── capturas/                  # Capturas de laptop y celular
│   ├── diagrama-pantallas.png     # Diagrama de funcionamiento
│   └── diagrama-pantallas.html    # Fuente editable del diagrama
├── public/favicon.svg
├── src/
│   ├── components/
│   │   ├── Layout.jsx             # Barra lateral, barra inferior y contenedor
│   │   ├── Footer.jsx             # Pie de página académico
│   │   └── ui.jsx                 # Tarjetas, insignias, campos y avatares
│   ├── context/VetContext.jsx     # Estado global y guardado en localStorage
│   ├── data/
│   │   ├── seed.js                # Servicios, veterinarios y datos de ejemplo
│   │   └── team.js                # Datos del equipo y la materia
│   ├── pages/                     # Una pantalla por archivo
│   ├── utils/                     # Fechas y estado de vacunas
│   ├── App.jsx                    # Rutas
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```

## Instalación y ejecución

Requisitos: [Node.js](https://nodejs.org/) 20 o superior.

```bash
git clone https://github.com/faedvelasco-ops/patitasvet.git
cd patitasvet
npm install
npm run dev
```

Abrir la dirección que muestra la terminal (normalmente http://localhost:5173).

Para generar la versión de producción:

```bash
npm run build     # crea la carpeta dist/
npm run preview   # sirve dist/ en http://localhost:4173
```

### Despliegue en GitHub Pages

La rama `gh-pages` contiene la versión compilada (`dist/`). Para publicarla: **Settings → Pages → Source: Deploy from a branch → `gh-pages` / `(root)`**. Para actualizarla después de un cambio, se ejecuta `npm run build` y se copia el contenido de `dist/` a esa rama.

## Diagrama de funcionamiento

![Diagrama de pantallas](docs/diagrama-pantallas.png)

## Capturas

### Laptop

| Inicio | Mascotas |
|---|---|
| ![](docs/capturas/laptop_01_inicio.png) | ![](docs/capturas/laptop_02_mascotas.png) |
| **Detalle de mascota** | **Registrar mascota** |
| ![](docs/capturas/laptop_03_detalle_mascota.png) | ![](docs/capturas/laptop_04_registrar_mascota.png) |
| **Citas** | **Agendar cita** |
| ![](docs/capturas/laptop_05_citas.png) | ![](docs/capturas/laptop_06_agendar_cita.png) |
| **Vacunas** | **Servicios** |
| ![](docs/capturas/laptop_07_vacunas.png) | ![](docs/capturas/laptop_08_servicios.png) |

### Celular

| Inicio | Agendar cita | Vacunas | Pie de página |
|---|---|---|---|
| ![](docs/capturas/celular_01_inicio.png) | ![](docs/capturas/celular_06_agendar_cita.png) | ![](docs/capturas/celular_07_vacunas.png) | ![](docs/capturas/celular_09_pie_de_pagina.png) |

## Conclusiones

Este proyecto me permitió aplicar en un tema distinto el método de trabajo de las prácticas anteriores: definir el problema, planear las pantallas, construir con apoyo de IA y comprobar cada resultado. La IA aceleró mucho la escritura del código, pero las pruebas en distintos tamaños de pantalla fueron las que encontraron los errores visuales que había que corregir.

También me quedó claro que una aplicación sencilla puede resolver un problema real si se organiza bien la información: con solo tres colecciones de datos (mascotas, citas y vacunas) la clínica puede evitar citas empalmadas y vacunas vencidas.
