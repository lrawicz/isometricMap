import { canvas, ctx } from "./core/canvas";
import {  setupCameraControls } from "./core/events";
import { loadTiles } from "./core/tileset";
import { drawAll } from "./core/renderer";
import { addObjects } from "./core/data/boats";
import { scale } from "./core/camera";
import { getActiveMap, loadMaps } from "./core/map";
async function start() {
  setupCameraControls(canvas);
  await loadTiles();
  loadMaps()
  addObjects()
  await loop();
}
function sleep (time:number) {
  return new Promise((resolve) => setTimeout(resolve, time));
}

async function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#555555";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(0, 0);
    ctx.scale(scale, scale);
    drawAll();
    ctx.restore();
    //await sleep(1000/60)
    requestAnimationFrame(loop);
}

start();