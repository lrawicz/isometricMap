import { originX, originY } from "../tools/isometricOrigin"

export let camera:{x:number,y:number} = {x:-666.26,y:-127}//{x:-originX(),y:originY()*5}//{x:-172,y:28};
export let scale =0.1//2.11//0.75;
export const zoomSpeed =0.001//2.11//0.75;
export const minZoom = 0.1
export const maxZoom = 8
export let rotationState:0|90|180|270 = 0;

export function setScale(newScale:number){
  scale = newScale
}
