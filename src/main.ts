import { isometricCanvas, isometricCtx, logCanvas, logCtx, menuCanvas, menuCtx, resizeAllCanvas } from "./core/canvas";
import { crearVisualizacionJSON, drawInfo, setLogData } from "./core/menu/menu";
import { loader } from "./core/isometric/loader";
import { rerender } from "./core/isometric/draw/renderer";
import { setupCameraControls } from "./core/isometric/events";
import { mapAdministrator } from "./core/isometric/singletons/mapAdministrator";
import { ObjAdministrator } from "./core/isometric/singletons/objectAdministrator";
import { userSelection } from "./core/isometric/singletons/UserSelection";
import { LoaderSystem } from "./core/loader";
import { setupWaterControls } from "./core/menu/waterControls";
import PortMap from "./core/isometric/portMap";
import { globalConfig } from "./globalConfig";

import { ObjectVisualizer } from "./core/tools/ojectVisualizer";

const visualizerObjectInfo = new ObjectVisualizer('objectInfo');
const visualizerWeatherInfo = new ObjectVisualizer('weatherInfo');

async function start() {
  try {
    LoaderSystem.show('Iniciando Puerto Isométrico...');
    setupWaterControls();

    // Configurar el tamaño inicial de los canvas y escuchar cambios
    resizeAllCanvas(); // Llamada inicial
    window.addEventListener('resize', resizeAllCanvas);
    LoaderSystem.update(0, 'Configurando controles...');
    setupCameraControls(isometricCanvas);

    await LoaderSystem.loadingAssets()

    LoaderSystem.update(100, 'Inicializando mapa...');
    mapAdministrator.initialize();

    // Carga inicial de objetos
    await fetchAndLoadObjects();
    // Iniciar el sondeo periódico de objetos
    startObjectPolling();
    loop();

    setTimeout(() => {
      LoaderSystem.hide();
      document.getElementById('content')!.style.display = 'block';
      document.getElementById('menuCanvas')!.style.display = 'block';
      document.getElementById('water-controls')!.style.display = 'block';
      document.getElementById('weatherInfo')!.style.display = 'block';
      document.getElementById('objectInfo')!.style.display = 'block';

      // Data de prueba para visualización
      var obj = {
        info: {
          nombre: "Puerto Isométrico",
          version: "1.0.0",
          fecha: new Date().toLocaleDateString(),
        },
        items: [
          {
            id: 1,
            nombre: "Contenedor 1",
            tipo: "contenedor",
            contenido: "Contenido del contenedor 1"
          },
          {
            id: 2,
            nombre: "Contenedor 2",
            tipo: "contenedor",
            contenido: "Contenido del contenedor 2"
          }
        ]
      }

      visualizerObjectInfo.visualize(obj, "Objeto de Ejemplo");
      visualizerWeatherInfo.visualize({
        clima: "Soleado",
        temperatura: "25°C",
        humedad: "60%",
        viento: "10 km/h"
      }, "Información del Clima");
    }, 800);

    const portMap = new PortMap();
  } catch (error) {
    console.error("Error de inicialización:", error);
    LoaderSystem.update(
      0,
      'Error al cargar',
      error instanceof Error ? error.message : 'Error desconocido'
    );
  }
}

function sleep(time: number) {
  return new Promise((resolve) => setTimeout(resolve, time));
}

async function loop() {
  //addObjects()
  // resizeAllCanvas() // <-- ELIMINADO DEL LOOP PRINCIPAL
  // menuCtx.globalAlpha = 0.5
  // logCtx.globalAlpha = 0.5

  isometricCtx.clearRect(0, 0, isometricCanvas.width, isometricCanvas.height);
  menuCtx.clearRect(0, 0, menuCanvas.width, menuCanvas.height);
  // logCtx.clearRect(0, 0, logCanvas.width, logCanvas.height);


  isometricCtx.fillStyle = "#555555";


  isometricCtx.fillRect(0, 0, isometricCanvas.width * 2, isometricCanvas.height * 2);

  userSelection.follow()
  drawInfo()
  rerender();

  //menu
  setLogData(userSelection.selectedTile)
  setTimeout(() => {
    requestAnimationFrame(loop);
  }, 1000 / globalConfig.FPS);
}

// Función para obtener y cargar objetos una vez
async function fetchAndLoadObjects() {
  try {
    await ObjAdministrator.fetch();
    //console.log("Objetos cargados/actualizados.");
  } catch (error) {
    console.error("Error al obtener o cargar objetos:", error);
  }
}

// Inicia el sondeo periódico de objetos
async function startObjectPolling() {
  console.log(`pulling: ${globalConfig.isPollingObjects}  at ${globalConfig.waitPulling / 1000} seconds.`)
  while (globalConfig.isPollingObjects) {
    await sleep(globalConfig.waitPulling);
    if (!globalConfig.isPollingObjects) break; // Salir si el sondeo se detuvo durante el sleep

    //console.log("Sondeo: Verificando nuevos objetos...");
    await fetchAndLoadObjects();
  }
  console.log("Sondeo de objetos detenido.");
}

// Detiene el sondeo de objetos
function stopObjectPolling() {
  console.log("Solicitando detener el sondeo de objetos...");
  globalConfig.isPollingObjects = false;
}

start();

// Opcional: Detener el sondeo si la ventana se cierra para limpiar recursos
// window.addEventListener('beforeunload', stopObjectPolling);
