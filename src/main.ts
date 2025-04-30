import { canvas, ctx } from "./core/canvas";
import {  setupCameraControls } from "./core/events";
import { loadTiles } from "./core/tileset";
import { drawAll } from "./core/renderer";
import { addBoats } from "./core/data/boats";
import { changeMap, setActiveMap } from "./core/data/maps/actualMap";
import { map01 } from "./core/data/maps/map01";
import { map03 } from "./core/data/maps/map03";
import { map02 } from "./core/data/maps/map02";
import { scale } from "./core/camera";
async function start() {
  setupCameraControls(canvas);
  setActiveMap(map01)
  addBoats()
  await loadTiles();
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