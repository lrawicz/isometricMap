
import { camera, scale } from "../core/camera";
import { canvas } from "../core/canvas";
import { tiles, tileSize } from "../core/tileset";
const raw_origenY = 200 + tileSize.height + (tileSize.height / 2) * scale;

function getOriginY(){
  return raw_origenY + tileSize.height + (tileSize.height / 2) * scale;
}
export function isoToScreen(position:{x: number, y: number},tileProps:{width:number,height:number},camera:{x:number,y:number},scale:number,canvas:any): [number, number] {
    const baseX = (position.x - position.y) * tileProps.width/2 ;
    const baseY = (position.x + position.y) * tileProps.height/2 ;
    const screenX = (baseX - camera.x) * scale + canvas.width / 2;
    const screenY = (baseY - camera.y) * scale  + getOriginY();
    //console.log(screenX,screenY)
    return [screenX, screenY];
  }
export function screenToIso(
    mouseX: number,
    mouseY: number,
  ): { x: number; y: number } {
    //console.log(mouseX,mouseY)
    const centerX = canvas.width / 2;
    const centerY = getOriginY();
  
    // Coordenadas relativas a la cámara y centrado
    const worldX = (mouseX - centerX) / scale + camera.x;
    const worldY = (mouseY - centerY) // scale + camera.y;
    console.log(`mouseY:${mouseY} `)
    console.log(`worldY:${worldY} `)
    console.log(mouseY,centerY,worldY)
    //console.log(worldX,worldY)
    // Inversa de isoToScreen
    const isoX = Math.floor((worldY / tileSize.height + worldX / tileSize.width));
    const isoY = Math.floor((worldY / tileSize.height - worldX / tileSize.width));
    console.log(`isoY:${isoY} `)
  
    return { x: Math.floor(isoX / 2), y: Math.floor(isoY / 2) };
  }
  export function screenToIso_2(
    screenX: number,
    screenY: number,
  ): { x: number; y: number } {
    // 📍 nuevo origen visual: donde se dibuja la casilla (0,0)
    const originScreenX = canvas.width / 2 - camera.x * tileSize.width * scale;
    const originScreenY = getOriginY() - camera.y * tileSize.height * scale;
  
    // Convertir pixel screen a posición relativa al origen visual
    const relX = (screenX - originScreenX) / (tileSize.width * scale);
    const relY = (screenY - originScreenY) / (tileSize.height * scale);
  
    // Inversa de proyección isométrica
    const isoX = Math.floor((relY + relX) / 2);
    const isoY = Math.floor((relY - relX) / 2);
  
    return { x: isoX, y: isoY };
  }
export function detectTileLevel(
    screenX: number,
    screenY: number,
    x: number,
    y: number,
    maxLevel: number
  ): number | null {
    for (let level = maxLevel; level >= 0; level--) {
      const [sx, sy] = isoToScreen(
        { x, y },
        { width: tileSize.width, height: tileSize.height },
        camera,
        scale,
        canvas
      );
  
      const drawX = sx - (tileSize.width / 2) * scale;
      const drawY = sy - tileSize.height * scale - (tileSize.height / 2) * level;
  
      const drawW = tileSize.width * scale;
      const drawH = tileSize.height * 2 * scale;
  
      if (
        screenX >= drawX &&
        screenX <= drawX + drawW &&
        screenY >= drawY &&
        screenY <= drawY + drawH
      ) {
        return level;
      }
    }
  
    return null; // No nivel detectado visualmente
  }
export function getOccupiedTiles(
    position: { x: number, y: number },
    size: { width: number, height: number },
    orientation: "northeast" | "nortwest" | "southeast" | "southwest"
  ): { x: number, y: number }[] {
    const tiles: { x: number, y: number }[] = [];
  
    let dx = 0;
    let dy = 0;
  
    switch (orientation) {
      case "northeast": dx = 0; dy = -1; break;
      case "nortwest": dx = 0; dy = 1; break;
      case "southeast":  dx = 1; dy = 0; break;
      case "southwest":  dx = -1; dy = 0; break;
    }
  
    const length = size.height;
    for (let i = 0; i < length; i++) {
      tiles.push({ x: position.x + dx * i, y: position.y + dy * i });
    }
  
    return tiles;
  }


export function getScaledSizeInPixels(
    size: { width: number, height: number },
    orientation: "north" | "south" | "east" | "west"
): { width: number; height: number } {
    if (orientation === "north" || orientation === "south") {
      return {
        width: tileSize.width,
        height: tileSize.height * size.height
      };
    } else {
      return {
        width: tileSize.width * size.width,
        height: tileSize.height * 2 // mantén algo visual vertical para que el barco no se "aplane"
      };
    }
  }