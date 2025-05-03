import { isometricCanvas, isometricCtx, menuCanvas, menuCtx } from "./core/canvas";
import {  setupCameraControls } from "./core/events";
import { loadTiles } from "./core/tileset";
import { drawAll } from "./core/renderer";
import { addObjects } from "./data/boats";
import { scale } from "./core/camera";
import { getActiveMap, loadMaps } from "./core/map";
import { drawInfo } from "./menuInfo/menu";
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
    await sleep(1000/30)
    requestAnimationFrame(loop);
}

start();