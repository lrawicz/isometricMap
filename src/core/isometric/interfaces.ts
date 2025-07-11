export type Orientation = "NW" | "NE" | "SE" | "SW";

export interface cameraProps{
  x:number,
  y:number,
  scale:number
}

export interface isoPosition{
  superZ?:number
  z:number,
  subZ?:number
  y:number,
  x:number,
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
    positionFromServer:isoPosition
    originalPositionFromServer?:isoPosition
    id:string,
    childs?:Omit<DynamicObject, "orientation"|"position" | "positionFromServer">[];
    hasWood?:number
    size:isoSize,
    type:"sand"|"floor"|"boat"
        |"car"|"montacargas"|"grua"
        |"carbon"|"container"|"truck"
        |"wood"|"barrera"|"casita"|"selection"
        |"barrera"|"casita"
    floorType:"ground"|"water"|null
    orientation:Orientation
    info?:Record<string,any>|null
    spriteSelected?:string,
    sorting?:number,
    nonInteractive?:boolean,
    color?:string,
    childList?:string[],
    hasParent?:boolean,
}
export interface staticObject{
  position:isoPosition
  spriteJSON:SpriteJSONData
}
export interface Frame {
  startX:number,
  startY:number,
  width:number,
  height:number,
  frames:null|number,
  originalSize?:isoSize,
  anchorOffset?: { x: number, y: number }; // Point in sprite (relative to its top-left) for world anchoring
}

export interface SpriteJSONData {
  spriteSheetSrc:string,
  img?: HTMLImageElement,
  sprites:    Record<string, {
      NW?:Frame[],
      NE?:Pick<Frame,"anchorOffset">[],
      SE:Frame[],
      SW?:Pick<Frame,"anchorOffset">[]
  }
  >
}