import { camera, scale } from "../isometric/camera";
import { drawSquare } from "../isometric/draw";
import { setSelectedTile } from "../isometric/selectedTile";
import { LEVEL_HEIGHT, TILE_HEIGHT, TILE_WIDTH } from "../isometric/types";

// import { LEVEL_HEIGHT, TILE_HEIGHT, TILE_WIDTH } from "../core/types";
export function isoToScreen(
    iso: { x: number; y: number; z: number }
  ): [number, number] {
    /* 2 : 1 → media anchura / media altura para proyectar X‑Y */
    const halfW = TILE_WIDTH /4;
    const halfH = TILE_HEIGHT/4;
  
    const baseX = (iso.x - iso.y) * halfW;
    const baseY = (iso.x + iso.y) * halfH;
    let screenX = (baseX - camera.x) * scale
    let screenY = (baseY - camera.y) * scale 
    screenY -= iso.z * LEVEL_HEIGHT * scale;
    drawSquare(screenX, screenY)
    return [screenX, screenY];
  }
export function screenToIso_testing(screenX:number,screenY:number,z:number=1){
    const halfW = TILE_WIDTH /4;
    const halfH = TILE_HEIGHT/4;
    let iso : {x:number,y:number,z:number} = {x:0,y:0,z:z}
    const baseX = (iso.x - iso.y) * halfW;
    const baseY = (iso.x + iso.y) * halfH;
    //iso.x = (screenX/scale + camera.x)/halfW + iso.y
    //iso.y = ((screenY + (iso.z * LEVEL_HEIGHT * scale ))/scale + camera.y)/halfH- iso.x
    iso.x = (screenX/scale + camera.x)/halfW 
            + ((screenY + (iso.z * LEVEL_HEIGHT * scale ))/scale 
            + camera.y)/halfH
    iso.x = iso.x/2

    iso.y = ((screenY + (iso.z * LEVEL_HEIGHT * scale ))/scale + camera.y)/halfH
            - (screenX/scale + camera.x)/halfW 
    iso.y = iso.y/2
    //iso.x = (((screenX/scale + camera.x)/halfW * scale)/scale+camera.y/halfH)/2
    //iso.y = (((screenY + iso.z * LEVEL_HEIGHT * scale)/scale+camera.y)/halfH-(screenX/scale + camera.x)/halfW)/2
    setSelectedTile(iso)
    
    return (iso)
}