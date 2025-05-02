export let camera:{x:number,y:number} = {x:-172,y:-28}//{x:-172,y:28};
export let scale =0.75//2.11//0.75;
export let lastMouse:{x:number,y:number}={x:0,y:0}
export let isDragging:boolean
export let rotationState = 0; // 0: normal, 1: 90°, 2: 180°, 3: 270°

export function setScale(newScale:number){
  scale = newScale
}
