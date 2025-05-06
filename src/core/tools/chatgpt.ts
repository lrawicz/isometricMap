import { camera,scale } from "../isometric/camera";
import { LEVEL_HEIGHT, TILE_HEIGHT, TILE_WIDTH } from "../isometric/types";


export function screenToIso_06(
    screenX: number,
    screenY: number,
    z = 0                            // nivel sobre el que haces click
  ): { x: number; y: number } {
  
    /* 1. Deshacer la escala global y la cámara */
    const worldX = screenX / scale + camera.x;
    const worldY = (screenY + z * LEVEL_HEIGHT * scale) / scale + camera.y;
  
    /* 2. Inversa de la proyección isométrica 2 : 1                    *
     *    baseX = (x – y) · ½TILE_W                                    *
     *    baseY = (x + y) · ¼TILE_H                                    */
    const halfW = TILE_WIDTH  / 2;
    const halfH = TILE_HEIGHT / 4;
  
    const dx = worldX / halfW;   // (x – y)
    const dy = worldY / halfH;   // (x + y)
  
    const isoX = (dx + dy) / 2;
    const isoY = (dy - dx) / 2;
  
    return {
      x: Math.floor(isoX),
      y: Math.floor(isoY)
    };
  }