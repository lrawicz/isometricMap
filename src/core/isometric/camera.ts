export let camera:{x:number,y:number} = {x:-879.4,y:7.2}
export let scale =0.22//2.11//0.75;
export const zoomSpeed =0.001//2.11//0.75;
export const minZoom = 0.04
export const maxZoom = 8
export let rotationState:0|90|180|270 = 0;

let isCameraDirty = true; // Flag para saber si el mapa necesita ser redibujado

export function setScale(newScale:number){
  scale = newScale
  setCameraDirty();
}

export const getIsCameraDirty = () => isCameraDirty;
export const setCameraDirty = () => isCameraDirty = true;
export const clearCameraDirty = () => isCameraDirty = false;
