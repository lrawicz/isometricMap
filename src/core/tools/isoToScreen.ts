import { camera, scale } from "../isometric/camera";
import { drawSquare, Position } from "../isometric/draw";
import { isometricType, tileHeight, tileRealSize, tileWidth } from "../isometric/tileSize";
import { originX, originY } from "./isometricOrigin";


export function isoToScreen(data:Position): [number, number]{
  if(isometricType ==="real")
    return isoRealToScreen(data)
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

/**
 * Convierte coordenadas isométricas reales → coordenadas de pantalla.
 *
 * @param iso      Posición en isométrico real (ejes a 120°).
 * @returns        [ x, y ] en píxeles de pantalla (origen arriba-izquierda).
 */
export function isoRealToScreen(
  iso: { x: number; y: number; z: number },
): [number, number ]
 {
  const tileUnit = tileRealSize()/scale
  /* --- 1)  Dimensiones básicas para isométrico real (30°) ------------ */
  const halfW       = (Math.sqrt(3) * tileUnit) / 2; // ≈ 0,866 × tileUnit
  const halfH       =  tileUnit / 2;                 // = 0,5   × tileUnit
  const levelHeight =   (Math.sqrt(3)-1) * tileUnit

  /* --- 2)  Proyección mundo → plano (sin cámara ni zoom) ------------- */
  const worldX = (iso.x - iso.y) * halfW;
  const worldY = (iso.x + iso.y) * halfH - iso.z * levelHeight//*0.875//*9/16 ;

  /* --- 3)  Aplicar cámara y zoom ------------------------------------- */
  const screenX = (worldX - camera.x - originX()) * scale;
  const screenY = (worldY - camera.y - originY()) * scale;
  //drawSquare(screenX, screenY)
  return [screenX, screenY ];
}

