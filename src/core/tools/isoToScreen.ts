import { isometricCanvas } from "../canvas";
import { camera, scale } from "../isometric/camera";
import { drawSquare } from "../isometric/draw";
import { setSelectedTile } from "../isometric/selectedTile";
import { levelHeight, tileHeight, tileWidth } from "../isometric/tileSize";
import { getOriginY } from "./math";

export function isoToScreen(
  { x, y, z }: { x: number; y: number; z: number },
){
  const w = tileWidth();
  const h = tileHeight();
  const levelZ = tileHeight(); // Cambié de levelHeight() a tileHeight() para que el cubo tenga altura completa

  // Proyección isométrica estándar
  let screenX = (x - y) * (w / 2);
  let screenY = (x + y) * (h / 2) - z * levelZ;

  // Ajuste de cámara
  screenX -= camera.x;
  screenY -= camera.y;
  return [ screenX, screenY ];
}
  export function isoToScreen_old(
    { x, y, z }: { x: number; y: number; z: number }
  ): [number, number] {
    /* 2 : 1 → media anchura / media altura para proyectar X‑Y */
    const halfW = tileWidth()/2 ;
    const halfH = tileHeight()/2 ;
  
    const baseX = (x - y) * halfW;
    const baseY = (x + y) * halfH;
  
    /* Altura real de un nivel (la cara vertical del cubo)            *
     * Si tus sprites miden otra cosa, pon aquí la medida exacta.      */
    
  
    let screenX = (baseX - camera.x) ;
    let screenY = (baseY - camera.y);
    screenY -= z * levelHeight();
    drawSquare(screenX, screenY)
    return [screenX, screenY];
  }
export function screenToIso_testing(screenX:number,screenY:number,z:number=1){
    const halfW = tileWidth() /4;
    const halfH = tileHeight()/4;
    let iso : {x:number,y:number,z:number} = {x:0,y:0,z:z}
    const baseX = (iso.x - iso.y) * halfW;
    const baseY = (iso.x + iso.y) * halfH;
    //iso.x = (screenX/scale + camera.x)/halfW + iso.y
    iso.x = (screenX/scale + camera.x)/halfW 
            + ((screenY + (iso.z * levelHeight() ))/scale 
            + camera.y)/halfH
    iso.x = iso.x/2

    iso.y = ((screenY + (iso.z * levelHeight() ))/scale + camera.y)/halfH
            - (screenX/scale + camera.x)/halfW 
    iso.y = iso.y/2
    //iso.x = (((screenX/scale + camera.x)/halfW * scale)/scale+camera.y/halfH)/2
    setSelectedTile(iso)
    
    return (iso)
}