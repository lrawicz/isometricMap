export let camera:{x:number,y:number} = {x:-879.4,y:7.2}
export let scale =0.22//2.11//0.75;
export const zoomSpeed =0.001//2.11//0.75;
export const minZoom = 0.1
export const maxZoom = 8
export let rotationState:0|90|180|270 = 0;

export function setScale(newScale:number){
  scale = newScale
}
