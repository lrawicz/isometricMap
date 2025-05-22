
import { maxZLevel, waterLevel } from "../../data/Zlevel";
import { camera, scale } from "../isometric/camera";
import { drawSquare, Position } from "../isometric/draw";
import { isometricType, levelHeight, tileHeight, tileRealSize, tileWidth } from "../isometric/tileSize";
import { setLogData } from "../menu/menu";
import { originX, originY } from "./isometricOrigin";
import { isoToScreen } from "./isoToScreen";

/** Devuelve todas las (x,y,z) que podrían corresponder a una coordenada
 *  de mouse, teniendo en cuenta zoom, cámara y nivel máximo.
 *
 *  @param screenX  –posición X del click dentro del canvas
 *  @param screenY  –posición Y del click dentro del canvas
 *  @param zMax     –nivel máximo a comprobar (por defecto 5)
 */
export function screenToIsoMultipleZ(
  screen:{x:number,y:number},
  zMax: number = maxZLevel
){
  let result:any
  if(isometricType==="videogame"){
    result=  screenToIsoMultipleZ_videogame(screen,zMax)
  }
  if(isometricType==="real"){
    result =  screenToIsoReal_Gemini2(screen,zMax)
  }
  console.log(result)
  setLogData(result[waterLevel+1])
  return result
}
export function screenToIsoMultipleZ_videogame(
  screen:{x:number,y:number},
  zMax: number = maxZLevel
): { x: number; y: number; z: number }[] {

  let result: { x: number; y: number; z: number }[] = [];
  const centerX = originX()*scale + levelHeight()*(scale/0.5)/4
  const centerY = originY()*scale -tileHeight()*(scale/0.5)/4 
  /* --- 1)  Convertimos pantalla → “mundo” quitando el zoom ----------- */
  const baseX = (screen.x - centerX) / scale + camera.x;
  const baseY_noZ = (screen.y - centerY) / scale + camera.y;  // sin Z

  /* --- 2)  Constantes de proyección —¡¡ya incluyen el zoom!! --------- */
  const halfW = tileWidth()  / 2;   // 32 px * scale
  const halfH = tileHeight() / 2;   // 16 px * scale  (proyección 2:1)
  const lvlH  = levelHeight();      // 16 px * scale

  for (let z = 0; z <= zMax; z++) {
    // Volvemos al Y “real” (antes de que isoToScreen restara el nivel)
    const baseY = baseY_noZ + z * lvlH;

    // Fórmulas inversas de la proyección 2:1
    let fx = (baseX / halfW + baseY / halfH) / 2;
    let fy = (baseY / halfH - baseX / halfW) / 2;

    // Redondeo al centro de la loseta
    const x = Math.floor(fx + 0.5);
    const y = Math.floor(fy + 0.5);

    result.push({ x, y, z });
  }
  return result;
}
/**
 * Convierte un clic de pantalla en todas las losetas isométricas (reales, 30°)
 * que podría estar tocando. Devuelve una lista (x, y, z) con enteros.
 */
export function screenToIsoMultipleZ_real(
    screen: { x: number; y: number },
    maxZ: number,
    eps = 0.00            // tolerancia geométrica: 5 % del rombo
  ): { x: number; y: number; z: number }[] {
  
    /* 1· Constantes iguales a isoRealToScreen -------------------------- */
    const tileUnit    = tileRealSize() /scale;
    const halfW       =  Math.sqrt(3) * tileUnit / 2;
    const halfH       =  tileUnit / 2;
    const levelH      = (94 / 128)   * tileUnit;
  
    /* 2· Pantalla → mundo ---------------------------------------------- */
    const worldX = screen.x / scale + camera.x + originX() 
    const worldY = ((screen.y ) / scale)  // ← ↓½ loseta
    +  camera.y + originY();
    const hits: { x: number; y: number; z: number }[] = [];
  
    for (let z = 0; z < maxZ; z++) {
      drawSquare(screen.x,screen.y,halfH)
      /* 3· Solución fraccionaria --------------------------------------- */
      const d  =  worldX / halfW;
      const s  = (worldY + z * levelH) / halfH;
      const xF = (d + s) / 2;
      const yF = (s - d) / 2;
  
      /* 4· Probar vecindad ±1 ------------------------------------------ */
      for (let x = Math.floor(xF) - 1; x <= Math.ceil(xF) + 1; x++) {
        for (let y = Math.floor(yF) - 1; y <= Math.ceil(yF) + 1; y++) {
  
          /* reproyección directa */
          const [px, py] = isoToScreen({ x, y, z });
  
          /* 5· Rombo: |Δx|/halfW + |Δy|/halfH ≤ 1 + ε ------------------ */
          const inside =
            Math.abs(px - screen.x) / (halfW * scale) +
            Math.abs(py - screen.y) / (halfH * scale) <= 1 + eps;
  
          if (inside) hits.push({ x, y, z });
        }
      }
    }
    console.log(hits)
    return hits;
  }




/**
 * Convierte coordenadas de pantalla → coordenadas isométricas reales para un rango de Z.
 *
 * @param screenX        Coordenada X en píxeles de pantalla (origen arriba-izquierda).
 * @param screenY        Coordenada Y en píxeles de pantalla (origen arriba-izquierda).
 * @param maxZ           El valor máximo de Z a considerar.
 * @param zStep          El incremento para Z en cada iteración (por defecto 1).
 * @returns              Un array de objetos { x: number; y: number; z: number }
 * que representan posibles coordenadas isométricas reales para el punto de pantalla
 * dado, para cada 'z' desde 0 hasta maxZ (inclusive, con un paso de zStep).
 */
export function screenToIsoRealMultiZ_Gemini(
  screen: { x: number; y: number },
  maxZ: number = 5,
  zStep: number = 1 // Puedes ajustar este paso según la granularidad que necesites para Z.
): { x: number; y: number; z: number }[] {
  const possibleIsoCoords: { x: number; y: number; z: number }[] = [];
  const tileUnit = tileRealSize() / scale;

  /* --- 1) Dimensiones básicas para isométrico real (30°) ------------ */
  const halfW = (Math.sqrt(3) * tileUnit) / 2; // ≈ 0,866 × tileUnit
  const halfH = tileUnit / 2;                 // = 0,5   × tileUnit
  const levelHeight = 95 / 128 * tileUnit;    // aprox 46 píxeles para 64 base6

  /* --- 2) Deshacer la aplicación de cámara y zoom (estas son constantes para cualquier Z) */
  const worldX = (screen.x / scale) + camera.x + originX();
  const worldY = (screen.y / scale) + camera.y + originY()// -((halfH*scale)/0.5 /8)

  /* --- 3) Iterar sobre los posibles valores de Z y calcular X e Y correspondientes */
  for (let z = 0; z <= maxZ; z += zStep) {
    // Estas son las mismas ecuaciones derivadas de la función inversa anterior
    // 1) iso.x - iso.y = worldX / halfW
    // 2) iso.x + iso.y = (worldY + z * levelHeight) / halfH

    const term1 = worldX / halfW;
    const term2 = (worldY + z * levelHeight) / halfH;

    const isoX = (term1 + term2) / 2;
    const isoY = (term2 - term1) / 2;

    possibleIsoCoords.push({ x: Math.round(isoX+1), y: Math.round(isoY+1), z: z });
  }
  return possibleIsoCoords;
}
export function screenToIsoReal_Gemini2(
  screen: { x: number; y: number },
  Zmax: number = 5,
): Position[] {
  const possibleCoords: Position[] = [];
  const tileUnit = 128;
  const halfW = (Math.sqrt(3) * tileUnit) / 2; // ≈ 0.866 × tileUnit
  const halfH = tileUnit / 2;                 // = 0.5   × tileUnit
  const levelHeight =   (Math.sqrt(3)-1) * tileUnit
  //const levelHeight =    tileUnit
  const origin_x:number = originX() 
  const origin_y:number = originY()  //-(Math.sqrt(3)) * tileUnit
  // --- 1) Invertir la aplicación de la cámara y el zoom (Pantalla → Mundo) ---
  // Original: screenX = (worldX - camera.x - originX()) * scale;
  // Invertido: worldX = (screenX / scale) + camera.x + originX();
  const worldX = (screen.x / scale) + camera.x + origin_x 
  const worldY = (screen.y / scale) + camera.y + origin_y 
                //- tileUnit; // hotfix
  // --- 2) Invertir la proyección isométrica (Mundo → Isométrico) ---
  // Iteramos Z desde 0 hacia Zmax.
  for (let z = 0; z < Zmax; z++) {
    // Original en isoRealToScreen (antes de cámara/zoom):
    // worldX = (iso.x - iso.y) * halfW;
    // worldY = (iso.x + iso.y) * halfH - iso.z * levelHeight;

    // Reorganizando las ecuaciones para resolver iso.x e iso.y:
    // Sea C1 = worldX / halfW
    // Sea C2 = (worldY + z * levelHeight) / halfH
    // Entonces:
    // iso.x - iso.y = C1
    // iso.x + iso.y = C2
    //
    // Resolviendo el sistema de ecuaciones:
    // (iso.x - iso.y) + (iso.x + iso.y) = C1 + C2  =>  2 * iso.x = C1 + C2  =>  iso.x = (C1 + C2) / 2
    // iso.x = (C1 + C2) / 2
    // (iso.x + iso.y) - (iso.x - iso.y) = C2 - C1  =>  2 * iso.y = C2 - C1  =>  iso.y = (C2 - C1) / 2
    // iso.y = (C2 - C1) / 2

    const C1 = worldX / (halfW );
    const C2 = (worldY+ (z * levelHeight)) / (halfH);

    const isoX = ((C1 + C2) / 2)
    const isoY = ((C2 - C1) / 2)

    possibleCoords.push({ x: Math.floor(isoX), y: Math.floor(isoY), z: z });
    //possibleCoords.push({ x: 39, y: Math.floor(isoY), z: z });
  }
  return possibleCoords;
}

export function screenToIsoRealTiles(
  screen: { x: number; y: number },
  maxZ = 5,
  eps  = 0.05            // tolerancia = ±5 % de un tile
): { x: number; y: number; z: number }[] {

  /* --- 1) Deshacer zoom + cámara EXACTAMENTE al revés que pintas ---- */
  const worldX = (screen.x - originX()) / scale + camera.x;
  const worldY = (screen.y - originY()) / scale + camera.y;

  /* --- 2) Constantes geométricas de TU proyección ------------------- */
  const tileUnit    = tileRealSize();              // sin dividir otra vez
  const halfW       = Math.sqrt(3) * tileUnit / 2; // ≈ 0,866·tileUnit
  const halfH       = tileUnit / 2;                // 0,5 ·tileUnit
  const levelHeight = (Math.sqrt(3) - 1) * tileUnit;

  /* --- 3) Barrido descendente de z ---------------------------------- */
  const hits: { x: number; y: number; z: number }[] = [];

  for (let z = maxZ; z >= 0; z--) {
    const syNoZ = worldY + z * levelHeight;

    const u = worldX / halfW;     //  (x - y)
    const v = syNoZ  / halfH;     //  (x + y)

    const x  = (u + v) / 2;
    const y  = (v - u) / 2;

    const ix = Math.round(x);
    const iy = Math.round(y);

    if (Math.abs(x - ix) <= eps && Math.abs(y - iy) <= eps) {
      hits.push({ x: ix, y: iy, z });
    }
  }
  return hits;
}