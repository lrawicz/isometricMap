import { camera,scale } from "../isometric/camera";
import { levelHeight, tileHeight, tileWidth } from "../isometric/tileSize";


export function screenToIso_06(
    screenX: number,
    screenY: number,
    z = 0                            // nivel sobre el que haces click
  ): { x: number; y: number } {
  
    /* 1. Deshacer la escala global y la cámara */
    const worldX = screenX / scale + camera.x;
    const worldY = (screenY + z * levelHeight()) / scale + camera.y;
  
    /* 2. Inversa de la proyección isométrica 2 : 1                    *
     *    baseX = (x – y) · ½TILE_W                                    *
     *    baseY = (x + y) · ¼TILE_H                                    */
    const halfW = tileWidth()  / 2;
    const halfH = tileHeight() / 4;
  
    const dx = worldX / halfW;   // (x – y)
    const dy = worldY / halfH;   // (x + y)
  
    const isoX = (dx + dy) / 2;
    const isoY = (dy - dx) / 2;
  
    return {
      x: Math.floor(isoX),
      y: Math.floor(isoY)
    };
  }