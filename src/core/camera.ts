export let camera:{x:number,y:number} = {x:162,y:1125}//{x:-172,y:28};
export let scale =1.7//2.11//0.75;
export const minZoom = 0.56
export const maxZoom = 2.5
export let lastMouse:{x:number,y:number}={x:0,y:0}
export let isDragging:boolean
export let rotationState = 0; // 0: normal, 1: 90°, 2: 180°, 3: 270°

export function setScale(newScale:number){
  scale = newScale
}
