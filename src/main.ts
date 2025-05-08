import { isometricCanvas, isometricCtx, menuCanvas, menuCtx, resizeAllCanvas } from "./core/canvas";
import { addObjects } from "./data/boats";
import { drawInfo } from "./core/menu/menu";
import { loadTiles } from "./core/isometric/tileset";
import { loadMaps } from "./core/isometric/map";
import { scale } from "./core/isometric/camera";
import { drawAll } from "./core/isometric/renderer";
import { setupCameraControls } from "./core/isometric/events";

const FramesPerSecond = 24

async function start() {
  setupCameraControls(isometricCanvas);
  await loadTiles();
  loadMaps()
  addObjects()
  await loop();
}
function sleep (time:number) {
  return new Promise((resolve) => setTimeout(resolve, time));
}

async function loop() {
  resizeAllCanvas()
  menuCtx.globalAlpha = 0.5
  isometricCtx.clearRect(0, 0, isometricCanvas.width, isometricCanvas.height);
  menuCtx.clearRect(0, 0, menuCanvas.width, menuCanvas.height);
  
  
  isometricCtx.fillStyle = "#555555";
  menuCtx.fillStyle = "#555555";


  isometricCtx.fillRect(0, 0, isometricCanvas.width, isometricCanvas.height);
  menuCtx.fillRect(0, 0, isometricCanvas.width, isometricCanvas.height);

  isometricCtx.save();
  menuCtx.save();
  
  isometricCtx.translate(0, 0);
  isometricCtx.scale(scale, scale);

  drawInfo()
  drawAll();
  
  isometricCtx.restore();
  menuCtx.restore();
  //menu
  await sleep(1000/FramesPerSecond)
  requestAnimationFrame(loop);
}

start();