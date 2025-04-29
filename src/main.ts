import { canvas, ctx } from "./core/canvas";
import { scale, setupCameraControls } from "./core/camera";
import { loadTiles } from "./core/tileset";
import { drawAll } from "./core/renderer";
import { addBoats } from "./core/data/boats";

async function start() {
  setupCameraControls(canvas);
  addBoats()
  await loadTiles();
  loop();
}

function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(0, 0);
    ctx.scale(scale, scale);
    drawAll();
    ctx.restore();
    //drawPort(3)
    //drawBoats();
    requestAnimationFrame(loop);
}

start();