import { camera, scale } from "../isometric/camera";
import { isometricCtx } from "../canvas";
import { LEVEL_HEIGHT, TILE_HEIGHT, TILE_WIDTH } from "../isometric/types";

export function fromScratch_screenToIso(screenX:number, screenY:number, z = 0) {
    const halfW = TILE_WIDTH / 2;
    const halfH = TILE_HEIGHT / 2;
  
    const worldX = screenX / scale + camera.x;
    const worldY = screenY / scale + camera.y + z * LEVEL_HEIGHT;
  
    const x = (worldY / halfH + worldX / halfW) / 2;
    const y = (worldY / halfH - worldX / halfW) / 2;
  
    return { x, y, z };
  }
export function fromScratch_isoToScreen( iso:{x:number, y:number, z:number}) {
    const halfW = TILE_WIDTH / 2;
    const halfH = TILE_HEIGHT / 2;
  
    const worldX = (iso.x - iso.y) * halfW;
    const worldY = (iso.x + iso.y) * halfH - iso.z * LEVEL_HEIGHT;
  
    const screenX = (worldX - camera.x) * scale;
    const screenY = (worldY - camera.y) * scale;
  
    return [screenX, screenY];
  }
  export function fromScratch_drawTile(image:any, isoCoord:{x:number,y:number,z:number}) {
    const [screenX, screenY] = fromScratch_isoToScreen(isoCoord);
  
    // Tamaño visible en pantalla (una loseta isométrica escalada)
    const boxW = TILE_WIDTH * scale;
    const boxH = TILE_HEIGHT * scale;
  
    // Escalado proporcional para que la imagen entre en la loseta
    const scaleFactor = Math.min(
      boxW / image.width,
      boxH / image.height
    );
  
    const drawW = image.width * scaleFactor;
    const drawH = image.height * scaleFactor;
  
    // Dibujo con ancla inferior centrada en la loseta
    const drawX = screenX - drawW / 2;
    const drawY = screenY - drawH;
    
    isometricCtx.drawImage(image, drawX, drawY, drawW, drawH);
  }