import { camera,scale } from "../isometric/camera";
import { levelHeight, tileHeight, tileWidth } from "../isometric/tileSize";


export function testeando(screenX:number,screenY:number,z:number =0){
    const halfW = tileWidth()  / 2;
    const halfH = tileHeight() / 4;
    
    let x = (( screenX/scale + camera.x) / halfW + (((screenY + (z * levelHeight())) /scale + camera.y) / halfH ))/2
    let y = (((screenY + (z * levelHeight())) /scale + camera.y) / halfH - ( screenX/scale + camera.x) / halfW )/2
    return {x,y}
}