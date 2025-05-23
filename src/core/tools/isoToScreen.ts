import { camera, scale } from "../isometric/camera";
import { drawSquare, Position } from "../isometric/draw";
import { isometricType, tileHeight, tileRealSize, tileWidth } from "../isometric/tileSize";
import { isometricToScreen } from "./isometric_calculation";
import { originX, originY } from "./isometricOrigin";


export function isoToScreen(data:Position): [number, number]{
  if(isometricType ==="real")
    return isometricToScreen(data)
  if(isometricType ==="videogame")
    return isoToScreen_videogame(data)
  return [0,0]
}
function isoToScreen_videogame(
  { x, y, z }: Position,
): [number, number]{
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
