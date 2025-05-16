import { camera, scale } from "../isometric/camera";
import { drawSquare, Position } from "../isometric/draw";
import { isometricType, levelHeight, tileHeight, tileRealSize, tileWidth } from "../isometric/tileSize";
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

export function isoToScreen_real(
  { x, y, z }: Position
): [number, number] {
  // Factores para proyección isométrica real a 30°
  const cos30 = Math.sqrt(3) / 2; // ≈ 0.866
  const sin30 = 0.5;

  // Posición proyectada en unidades de tile
  const px = (x - y) * cos30;
  const py = (x + y) * sin30 - z;

  // Escalamos por tamaño del tile y zoom
  //const screenX = px * (tileRealSize() / 2) /scale - camera.x;
  //const screenY = py * (tileRealSize() / 2) /scale - camera.y;
  let tileZSize = 4*scale
  const screenX = px * (tileRealSize() / 2) / scale - camera.x ;
  const screenY = (py * (tileRealSize() / 2) 
                + z * tileZSize) / scale 
                - camera.y;
  
  return [screenX, screenY];
}




export function isoToScreenReal_chato3(
  { x, y, z }: { x: number; y: number; z: number },
): [number, number] {

  /* 1 .  Vectores base de proyección dimétrica 30° */
  const cos30 = Math.sqrt(3) / 2;   // ≈ 0.866
  const sin30 = 0.5;

  /* 2 .  Posición “mundo” en unidades de loseta (sin Z todavía) */
  const worldX = (x - y) * cos30;   // izquierda-derecha
  const worldY = (x + y) * sin30;   // profundidad

  /* 3 .  Convierte a píxeles: la mitad del ancho coloca el vértice   *
   *     de la loseta exactamente donde corresponde (2 : 1 clásico). */
  const halfTile = tileWidth() / 2 /scale;

  let px = worldX * halfTile;               // X en píxeles
  let py = worldY * halfTile;               // Y en píxeles (plano)

  /* 4 .  Aplica la altura del nivel Z                      *
   *     (ajusta levelHeight() a tu sprite:  = tileW()/2,   *
   *      ó la altura exacta que midan los laterales).      */
  py -= z * levelHeight();

  /* 5 .  Zoom y cámara                                    *
   *     - Primero quitamos la cámara del mundo            *
   *     - Luego aplicamos la escala (o al revés, si       *
   *       prefieres escalar la cámara también).           */
  px = (px - camera.x) * scale;
  py = (py - camera.y) * scale;

  return [px, py];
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
  const levelHeight =  3/4 * tileUnit//95/128 * tileUnit;                     // aprox 46 piexeles para 64 base6

  /* --- 2)  Proyección mundo → plano (sin cámara ni zoom) ------------- */
  const worldX = (iso.x - iso.y) * halfW;
  const worldY = (iso.x + iso.y) * halfH - iso.z * levelHeight//*0.875//*9/16 ;

  /* --- 3)  Aplicar cámara y zoom ------------------------------------- */
  const screenX = (worldX - camera.x) * scale;
  const screenY = (worldY - camera.y) * scale;
  //drawSquare(screenX, screenY)
  return [screenX, screenY ];
}

