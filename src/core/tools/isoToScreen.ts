import { camera } from "../isometric/camera";
import { tileHeight, tileWidth } from "../isometric/tileSize";
import { originX, originY } from "./isometricOrigin";

export function isoToScreen(
  { x, y, z }: { x: number; y: number; z: number },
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