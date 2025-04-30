import { camera, scale } from "../core/camera";
import { canvas } from "../core/canvas";
import { tileSize } from "../core/tileset";

export function isoToScreen(position:{x: number, y: number},tileProps:{width:number,height:number},camera:{x:number,y:number},scale:number,canvas:any): [number, number] {
    //const screenX = (x - y) * tileWidth / 2 + canvas.width / 2;
    //const screenY = (x + y) * tileHeight / 2 +100;
    const baseX = (position.x - position.y) * tileProps.width / 2;
    const baseY = (position.x + position.y) * tileProps.height / 2;
    const screenX = (baseX - camera.x) * scale + canvas.width / 2;
    const screenY = (baseY - camera.y) * scale  + 200;
    return [screenX, screenY];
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