import { camera,scale } from "../isometric/camera";
import { LEVEL_HEIGHT, TILE_HEIGHT, TILE_WIDTH } from "../isometric/types";


export function testeando(screenX:number,screenY:number,z:number =0){
    const halfW = TILE_WIDTH  / 2;
    const halfH = TILE_HEIGHT / 4;
    
    let x = (( screenX/scale + camera.x) / halfW + (((screenY + (z * LEVEL_HEIGHT * scale)) /scale + camera.y) / halfH ))/2
    let y = (((screenY + (z * LEVEL_HEIGHT * scale)) /scale + camera.y) / halfH - ( screenX/scale + camera.x) / halfW )/2
    return {x,y}
}