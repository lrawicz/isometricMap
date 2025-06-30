import { isometricCanvas, isometricCtx, resizeAllCanvas, mapBufferCanvas, mapBufferCtx } from "./core/canvas";
// Shoelace
import '@shoelace-style/shoelace/dist/themes/light.css';
import '@shoelace-style/shoelace/dist/themes/dark.css';
import { setBasePath } from '@shoelace-style/shoelace/dist/utilities/base-path.js';

import { drawInfo } from "./core/menu/menu";
import { getIsCameraDirty, clearCameraDirty } from "./core/isometric/camera";
import { setupCameraControls } from "./core/isometric/events";
import { mapAdministrator } from "./core/isometric/singletons/mapAdministrator";
import { ObjAdministrator } from "./core/isometric/singletons/objectAdministrator";
import { userSelection } from "./core/isometric/singletons/UserSelection";
import { LoaderSystem } from "./core/loader";
import { globalConfig } from "./globalConfig";

import {  JSONVisualizer_CameraInfo, JSONVisualizer_WeatherInfo } from "./ui/JSONVisualizer/JSONVisualizer";
import { setupUI } from "./ui/uiSetup";

/**
 * Intenta bloquear la orientación de la pantalla a horizontal.
 * Funciona mejor en navegadores que soportan la Screen Orientation API.
 * El CSS en orientation.css actúa como fallback.
 */
async function lockOrientation() {
  try {
    if (screen.orientation && typeof screen.orientation.lock === 'function') {
      await screen.orientation.lock('landscape');
      console.log('Orientación bloqueada a horizontal.');
    }
  } catch (error) {
    console.error('No se pudo bloquear la orientación:', error);
  }
}

async function start() {
  try {
    // Detecta la preferencia de tema del sistema operativo y aplica el tema de Shoelace.
    document.documentElement.classList.add('sl-theme-dark');
    // Nota: No es necesario añadir 'sl-theme-light' porque es el tema por defecto.

    // Apunta a la carpeta de assets de Shoelace en node_modules
    setBasePath('/node_modules/@shoelace-style/shoelace/dist/');

    LoaderSystem.show('Iniciando Puerto Isométrico...');
    // Intentar bloquear la orientación a horizontal
    await lockOrientation();
    // Configurar el tamaño inicial de los canvas y escuchar cambios
    resizeAllCanvas(); // Llamada inicial
    window.addEventListener('resize', resizeAllCanvas);
    LoaderSystem.update(0, 'Configurando controles...');
    setupCameraControls(isometricCanvas);

    await LoaderSystem.loadingAssets()

    LoaderSystem.update(100, 'Inicializando mapa...');

    setupUI()

    mapAdministrator.initialize();

    // Carga inicial de objetos
    await fetchAndLoadObjects();
    // Iniciar el sondeo periódico de objetos
    startObjectPolling();
    loop();

    setTimeout(() => {
      LoaderSystem.hide();
      document.getElementById('content')!.style.display = 'block';
      document.getElementById('weatherInfo')!.style.display = 'block';
      document.getElementById('objectInfo')!.style.display = 'block';
      document.getElementById('cameraInfo')!.style.display = 'block';
      JSONVisualizer_CameraInfo.visualize({},"camera Data")
      JSONVisualizer_WeatherInfo.visualize({}, "Información del Clima");
    }, 800);
    drawInfo()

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
  const dpr = window.devicePixelRatio || 1;
  // Limpiar canvas de menú
  //drawInfo();

  // 1. Si la cámara ha cambiado, redibujar el mapa de tiles en el buffer
  if (getIsCameraDirty()) {
    const bufferLogicalWidth = mapBufferCanvas.width / dpr;
    const bufferLogicalHeight = mapBufferCanvas.height / dpr;
    mapBufferCtx.clearRect(0, 0, bufferLogicalWidth, bufferLogicalHeight);
    mapBufferCtx.fillStyle = "#555555"; // Fondo
    mapBufferCtx.fillRect(0, 0, bufferLogicalWidth, bufferLogicalHeight);
    mapAdministrator.drawActiveMap();
    drawInfo()
    clearCameraDirty(); // Marcar como "limpio"
  }

  // 2. Limpiar el canvas principal y dibujar el buffer en él
  const logicalWidth = isometricCanvas.width / dpr;
  const logicalHeight = isometricCanvas.height / dpr;
  isometricCtx.clearRect(0, 0, logicalWidth, logicalHeight);
  isometricCtx.drawImage(mapBufferCanvas, 0, 0, logicalWidth, logicalHeight);

  // 3. Dibujar todos los objetos dinámicos encima
  userSelection.follow()
  ObjAdministrator.drawObjects();

  //menu
  setTimeout(() => {
    requestAnimationFrame(loop);
  }, 1000 / globalConfig.FPS);
}

// Función para obtener y cargar objetos una vez
async function fetchAndLoadObjects() {
  try {
    await ObjAdministrator.fetch();
    await ObjAdministrator.fetchClima()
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
