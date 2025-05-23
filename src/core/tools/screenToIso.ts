
import { maxZLevel, waterLevel } from "../../data/Zlevel";
import { camera, scale } from "../isometric/camera";
import { isometricType, levelHeight, tileHeight, tileWidth } from "../isometric/tileSize";
import { setLogData } from "../menu/menu";
import { screenToIsometric } from "./isometric_calculation";
import { originX, originY } from "./isometricOrigin";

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
    result = screenToIsometric(screen,zMax)
  }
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