import { SpriteJSONData } from "../../jsonData/interface";

export type Orientation = "NW" | "NE" | "SE" | "SW";

export interface isoPosition{
  x:number,
  y:number,
  z:number
}
export interface isoSize {
  /** Nº de losetas desde la popa hasta la proa [LARGO]                       */
  length: number; 
  /** Nº de losetas de manga (babor‑estribor). Normalmente 1 ó 2 [ANCHO]      */
  width:   number;
  /* Altura o profundidad */
  height?: number;
}

export interface MovingObject{
    redimension?:isoSize
    position:isoPosition
    lastPosition?:isoPosition
    id:string,
    size:isoSize,
    type:"tile"|"boat"|"car"|"montacarga"|"grua"|"carbon"|"container"|"truck"|"wood"
    spriteJSON:SpriteJSONData
    floorType:"ground"|"water"|null
    orientation:Orientation
    info?:Record<string,any>|null
    spriteSelected?:string
}
export interface staticObject{
  position:isoPosition
  spriteJSON:SpriteJSONData
}
// Note: dirVec was moved to utils.ts