
import { camera, scale } from "../isometric/camera";
import { levelHeight, tileHeight, tileWidth } from "../isometric/tileSize";

/** Devuelve todas las (x,y,z) que podrían corresponder a una coordenada
 *  de mouse, teniendo en cuenta zoom, cámara y nivel máximo.
 *
 *  @param screenX  –posición X del click dentro del canvas
 *  @param screenY  –posición Y del click dentro del canvas
 *  @param zMax     –nivel máximo a comprobar (por defecto 5)
 */
export function screenToIsoMultipleZ(
  screenX: number,
  screenY: number,
  zMax: number = 5
): { x: number; y: number; z: number }[] {

  const result: { x: number; y: number; z: number }[] = [];
  const centerX = tileWidth()/4 //64 // hot fix
  const originY = 0
  /* --- 1)  Convertimos pantalla → “mundo” quitando el zoom ----------- */
  const baseX = (screenX - centerX) / scale + camera.x;
  const baseY_noZ = (screenY - originY) / scale + camera.y;  // sin Z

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