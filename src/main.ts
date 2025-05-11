import { isometricCanvas, isometricCtx, menuCanvas, menuCtx, resizeAllCanvas } from "./core/canvas";
import { drawInfo } from "./core/menu/menu";
import { loadTiles } from "./core/isometric/tileset";
import { scale } from "./core/isometric/camera";
import { drawAll } from "./core/isometric/renderer";
import { setupCameraControls } from "./core/isometric/events";
import { mapAdministrator } from "./core/isometric/mapAdministrator";
import { MovObjAdministrator } from "./core/isometric/MovingObjectAdministrator";
import { waterLevel } from "./data/Zlevel";
import { userSelection } from "./core/isometric/UserSelection";

const FramesPerSecond = 60

async function start() {
  setupCameraControls(isometricCanvas);
  await loadTiles();
  mapAdministrator.initialize()

  //loops
  fetchObjects() // obtiene data cada 1 segundo
  loop() //loop prinicpal
  //await loop();
}
function sleep (time:number) {
  return new Promise((resolve) => setTimeout(resolve, time));
}

async function loop() {
  //addObjects()
  MovObjAdministrator.loadEntitiesAtActiveMap()
  resizeAllCanvas()
  menuCtx.globalAlpha = 0.5
  isometricCtx.clearRect(0, 0, isometricCanvas.width, isometricCanvas.height);
  menuCtx.clearRect(0, 0, menuCanvas.width, menuCanvas.height);
  
  
  isometricCtx.fillStyle = "#555555";
  menuCtx.fillStyle = "#555555";


  isometricCtx.fillRect(0, 0, isometricCanvas.width*2, isometricCanvas.height*2);
  menuCtx.fillRect(0, 0, menuCanvas.width, menuCanvas.height);

  isometricCtx.save();
  menuCtx.save();
  
  isometricCtx.translate(0, 0);
  isometricCtx.scale(scale, scale);
  userSelection.follow()
  drawInfo()
  drawAll();
  
  isometricCtx.restore();
  menuCtx.restore();
  //menu
  await sleep(1000/FramesPerSecond)
  requestAnimationFrame(loop);
}
async function fetchObjects(){
  await MovObjAdministrator.fetch()
  await sleep(1500).then(()=>{
    //console.log(mapAdministrator.getActiveMap()[waterLevel+1])

  })
  fetchObjects()
}

start();