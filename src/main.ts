import { isometricCanvas, isometricCtx, logCanvas, logCtx, menuCanvas, menuCtx, resizeAllCanvas } from "./core/canvas";
import { drawInfo, setLogData } from "./core/menu/menu";
import { loadTiles } from "./core/isometric/tileset";
import { rerender } from "./core/isometric/renderer";
import { setupCameraControls } from "./core/isometric/events";
import { mapAdministrator } from "./core/isometric/singletons/mapAdministrator";
import { ObjAdministrator } from "./core/isometric/singletons/objectAdministrator";
import { userSelection } from "./core/isometric/singletons/UserSelection";
import { LoaderSystem } from "./core/loader";
import { setupWaterControls } from "./core/menu/waterControls";
import PortMap from "./core/isometric/portMap";

const FramesPerSecond = 24

const OBJECT_POLLING_INTERVAL_MS = 3000; // Intervalo de sondeo: 3 segundos
let isPollingObjects = false; // Controla si el sondeo está activo

async function start() {
  try {
    LoaderSystem.show('Iniciando Puerto Isométrico...');
    setupWaterControls();

    // Configurar el tamaño inicial de los canvas y escuchar cambios
    resizeAllCanvas(); // Llamada inicial
    window.addEventListener('resize', resizeAllCanvas);
    LoaderSystem.update(0, 'Configurando controles...');
    setupCameraControls(isometricCanvas);

    await loadTiles();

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
      document.getElementById('logCanvas')!.style.display = 'block';
      document.getElementById('water-controls')!.style.display = 'block';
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
  logCtx.clearRect(0, 0, logCanvas.width, logCanvas.height);


  isometricCtx.fillStyle = "#555555";
  // menuCtx.fillStyle = "#555555";
  // logCtx.fillStyle = "#555555";
  


  isometricCtx.fillRect(0, 0, isometricCanvas.width * 2, isometricCanvas.height * 2);
  // menuCtx.fillRect(0, 0, menuCanvas.width, menuCanvas.height);
  // logCtx.fillRect(0, 0, logCanvas.width, logCanvas.height);

  isometricCtx.save();
  menuCtx.save();
  logCtx.save();

  isometricCtx.translate(0, 0);
  userSelection.follow()
  drawInfo()
  rerender();

  isometricCtx.restore();
  menuCtx.restore();
  logCtx.restore();
  //menu
  setLogData(userSelection.selectedTile)
  //await sleep(Math.floor( 1000 / FramesPerSecond))   //<--  comentar esta linea
  requestAnimationFrame(loop);
}

// Función para obtener y cargar objetos una vez
async function fetchAndLoadObjects() {
  try {
    await ObjAdministrator.fetch();
    ObjAdministrator.loadEntitiesAtActiveMap();
    //console.log("Objetos cargados/actualizados.");
  } catch (error) {
    console.error("Error al obtener o cargar objetos:", error);
  }
}

// Inicia el sondeo periódico de objetos
async function startObjectPolling() {
  isPollingObjects = true;
  console.log(`Iniciando sondeo de objetos cada ${OBJECT_POLLING_INTERVAL_MS / 1000} segundos.`);

  while (isPollingObjects) {
    await sleep(OBJECT_POLLING_INTERVAL_MS);
    if (!isPollingObjects) break; // Salir si el sondeo se detuvo durante el sleep

    //console.log("Sondeo: Verificando nuevos objetos...");
    await fetchAndLoadObjects();
  }
  console.log("Sondeo de objetos detenido.");
}

// Detiene el sondeo de objetos
function stopObjectPolling() {
  console.log("Solicitando detener el sondeo de objetos...");
  isPollingObjects = false;
}

start();

// Opcional: Detener el sondeo si la ventana se cierra para limpiar recursos
// window.addEventListener('beforeunload', stopObjectPolling);