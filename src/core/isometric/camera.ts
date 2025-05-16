import { originX, originY } from "../tools/isometricOrigin"

export let camera:{x:number,y:number} = {x:-1193.20,y:1705.25}//{x:-originX(),y:originY()*5}//{x:-172,y:28};
export let scale =1.5//2.11//0.75;
export const zoomSpeed =0.001//2.11//0.75;
export const minZoom = 0.4
export const maxZoom = 1.5
export let rotationState:0|90|180|270 = 0;

export function setScale(newScale:number){
  scale = newScale
}
