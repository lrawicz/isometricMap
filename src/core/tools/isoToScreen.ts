import { camera } from "../isometric/camera";
import { Position } from "../isometric/draw";
import { isometricType, tileHeight, tileWidth } from "../isometric/tileSize";
import { originX, originY } from "./isometricOrigin";


export function isoToScreen(data:Position){
  if(isometricType ==="real")
    return isoToScreen_real(data)
  if(isometricType ==="videogame")
    return isoToScreen_videogame(data)
}
function isoToScreen_videogame(
  { x, y, z }: Position,
){
  const w = tileWidth();
  const h = tileHeight();
  const levelZ = tileHeight(); // Cambié de levelHeight() a tileHeight() para que el cubo tenga altura completa

  // Proyección isométrica estándar
  let screenX = (x - y) * (w / 2);
  let screenY = (x + y) * (h / 2) - z * levelZ;

  // Ajuste de cámara
  screenX -= camera.x - originX();
  screenY -= camera.y - originY();
  return [ screenX, screenY ];
}

// aun no va a ser usado
function isoToScreen_real(
  { x, y, z }: Position,
): [number, number] {
  const size = tileWidth(); // Asumimos que X, Y y Z usan el mismo tamaño
  const sqrt3_2 = Math.sqrt(3) / 2;
  const half = 0.5;

  // Proyección isométrica real
  let screenX = size * (x * sqrt3_2 - y * sqrt3_2);
  let screenY = size * (x * half + y * half - z);

  // Ajuste de cámara
  screenX -= camera.x - originX();
  screenY -= camera.y - originY();

  return [screenX, screenY];
}
