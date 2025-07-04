# Puerto Isométrico (Isometric Port)

## Descripción

Este proyecto es un motor de renderizado isométrico 2.5D construido con TypeScript y HTML5 Canvas. Simula la vista de un puerto con varios objetos dinámicos y estáticos como barcos, camiones, contenedores y grúas. La aplicación obtiene datos de objetos de un backend, gestiona el estado de la cámara (zoom, paneo) y renderiza la escena de manera eficiente.

## Características Principales

-   **Motor Isométrico 2.5D:** Renderiza un mundo 2D con una perspectiva isométrica que simula profundidad (eje Z).
-   **Renderizado Eficiente con Canvas:** Utiliza un canvas de buffer para el mapa estático, que solo se redibuja cuando la cámara se mueve. Los objetos dinámicos se renderizan en cada fotograma sobre este buffer.
-   **Gestión de Cámara:** Soporte completo para paneo (arrastrar con ratón/dedo) y zoom (rueda del ratón/pellizcar) con punto de enfoque correcto.
-   **Administración de Objetos y Mapas:**
    -   Carga de múltiples mapas definidos por arrays 2D.
    -   Carga de objetos estáticos y dinámicos.
    -   Sondeo (Polling) periódico al backend para actualizar el estado de los objetos.
-   **Renderizado Basado en Datos:** La apariencia y el comportamiento de los objetos se definen en archivos JSON de spritesheets, lo que facilita la adición de nuevos tipos de objetos.
-   **Orden de Renderizado (Z-Sorting):** Los objetos se ordenan correctamente según su posición en el espacio isométrico para evitar solapamientos incorrectos.
-   **Interfaz de Usuario Interactiva:**
    -   Un "Meta Mapa" que permite cambiar entre diferentes zonas del puerto.
    -   Visualizadores de datos en tiempo real para depuración (cámara, objetos seleccionados, clima).
    -   Controles para modificar variables del entorno, como el nivel del agua.
-   **Interacción con Objetos:** Sistema de selección de objetos y casillas del mapa mediante clic/toque.

## Estructura del Proyecto

El código fuente está organizado de la siguiente manera:

```
/src
├── core/               # Lógica principal del motor
│   ├── canvas.ts       # Gestión de los canvas (principal y buffer)
│   ├── isometric/      # Lógica del motor isométrico
│   │   ├── camera.ts
│   │   ├── draw/       # Funciones de dibujado
│   │   ├── events.ts   # Manejo de eventos de usuario
│   │   ├── interfaces.ts
│   │   └── singletons/ # Patrón Singleton para administradores globales
│   └── tools/          # Funciones de utilidad (matemáticas, isometría)
├── data/               # Datos de los mapas y objetos estáticos
│   └── maps/
├── spritesheetJson/    # Definiciones JSON para los spritesheets
├── ui/                 # Componentes de la interfaz de usuario
├── globalConfig.ts     # Configuración global de la aplicación
└── main.ts             # Punto de entrada de la aplicación
```

## Conceptos Clave

### Bucle de Renderizado (Render Loop)

El bucle principal en `main.ts` está optimizado para el rendimiento.

1.  **Detección de "Cámara Sucia" (`isCameraDirty`):** El mapa de tiles, que es estático, solo se redibuja en un canvas de buffer (`mapBufferCanvas`) si la cámara ha cambiado (paneo, zoom). Esto evita redibujar cientos de tiles en cada fotograma.
2.  **Dibujado en Capas:** En cada fotograma:
    *   Se limpia el canvas principal (`isometricCanvas`).
    *   Se dibuja el contenido del canvas de buffer (el mapa estático) en el canvas principal.
    *   Se dibujan todos los objetos dinámicos (`totalObj`) encima del mapa.

### Administradores Globales (Singletons)

-   **`MapAdministrator`**: Gestiona la carga y el cambio entre diferentes mapas. Es responsable de dibujar el mapa de tiles en el canvas de buffer.
-   **`ObjAdministrator`**: Gestiona todos los objetos dinámicos y estáticos. Se encarga de obtener los datos del servidor, cargar los spritesheets y orquestar el dibujado de los objetos, asegurando el orden correcto mediante `isoQuickSort`.

### Dibujado Universal

La función `universalDraw` en `core/isometric/draw/Objects/universalDraw.ts` es el corazón del renderizado de objetos. Recibe una entidad y, basándose en su tipo, orientación y estado, busca la información del sprite correspondiente en los archivos JSON, calcula su posición y escala en la pantalla, y la dibuja en el canvas.

## Cómo Empezar

### Prerrequisitos

-   Node.js y npm (o yarn).
-   Un servidor backend corriendo que provea los endpoints de la API (p. ej., `/map/:mapId`, `/clima`).

### Instalación y Ejecución

1.  **Clonar el repositorio:**
    ```bash
    git clone <url-del-repositorio>
    cd <nombre-del-repositorio>
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Configurar el entorno:**
    Crea un archivo `.env` en la raíz del proyecto y define la URL de tu API. Consulta `src/globalConfig.ts`.
    ```
    VITE_API_URL=http://localhost:3000
    VITE_WAIT_PULLING=1000
    VITE_API_FPS=30
    ```

4.  **Iniciar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```
    La aplicación estará disponible en `http://localhost:5173` (o el puerto que indique Vite).

## Tecnologías Utilizadas

-   **TypeScript:** Para un código robusto y tipado.
-   **Vite:** Como herramienta de construcción y servidor de desarrollo.
-   **HTML5 Canvas:** Para el renderizado 2D.
-   **Shoelace:** Biblioteca de componentes web para la interfaz de usuario.
-   **Feature: Tablas** usar https://gridjs.io/
-   **Axios:** Para realizar peticiones HTTP al backend.