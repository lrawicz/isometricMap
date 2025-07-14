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
    id:string,
    type:"sand"|"floor"|"boat"
        |"car"|"montacargas"|"grua"
        |"carbon"|"container"|"truck"
        |"wood"|"barrera"|"casita"|"selection"
        |"barrera"|"casita"
    spriteSelected?:string, //will be removed

    
    //postion & size
    originalPositionFromServer?:isoPosition //TODO
    positionFromServer:isoPosition
    position:isoPosition
    size:isoSize,

    //rotation & orientation
    rotationFromServer?:{
      value:number,
      anclePoint:isoPosition|"self"
    }
    rotation?:{
      value:number,
      anclePoint:isoPosition|"self"
    }
    orientation:Orientation //will be removed

    //childs
    hasParent?:boolean,
    childList?:string[],
    childs?:Omit<DynamicObject, "orientation"|"position" | "positionFromServer">[]; //will be removed
    hasWood?:number

    
    info?:Record<string,any>|null
    sorting?:number,
    nonInteractive?:boolean,
    color?:string,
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