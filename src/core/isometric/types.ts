import { SpriteJSONData } from "../../spritesheetJson/interface";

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

export interface DynamicObject{
    position:isoPosition
    lastPosition?:isoPosition
    id:string,
    hasContainer?:boolean
    size:isoSize,
    type:"sand"|"floor"|"boat"|"car"|"montacargas"|"grua"|"carbon"|"container"|"truck"|"wood"|"barrera"|"casita"|"selection"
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