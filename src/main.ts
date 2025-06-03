import { isometricCanvas, isometricCtx, logCanvas, logCtx, menuCanvas, menuCtx, resizeAllCanvas } from "./core/canvas";
import { drawInfo, setLogData } from "./core/menu/menu";
import { loadTiles } from "./core/isometric/tileset";
import { drawAll } from "./core/isometric/renderer";
import { setupCameraControls } from "./core/isometric/events";
import { mapAdministrator } from "./core/isometric/mapAdministrator";
import { ObjAdministrator } from "./core/isometric/objectAdministrator";
import { userSelection } from "./core/isometric/UserSelection";
import { LoaderSystem } from "./core/loader";
import { setupWaterControls } from "./core/menu/waterControls";
import PortMap from "./core/isometric/portMap";

const FramesPerSecond = 24

async function start() {
  try {
    LoaderSystem.show('Iniciando Puerto Isométrico...');
    setupWaterControls();

    LoaderSystem.update(0, 'Configurando controles...');
    setupCameraControls(isometricCanvas);

    await loadTiles();

    LoaderSystem.update(100, 'Inicializando mapa...');
    mapAdministrator.initialize();

    fetchObjects();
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
  ObjAdministrator.loadEntitiesAtActiveMap()
  resizeAllCanvas()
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
  drawAll();

  isometricCtx.restore();
  menuCtx.restore();
  logCtx.restore();
  //menu
  setLogData(userSelection.selectedTile)
  //await sleep(Math.floor( 1000 / FramesPerSecond))   //<--  comentar esta linea
  requestAnimationFrame(loop);
}
async function fetchObjects() {
  await ObjAdministrator.fetch()
  await sleep(1500).then(() => {
    //console.log(mapAdministrator.getActiveMap()[waterLevel+1])

  })
  fetchObjects()
}

start();