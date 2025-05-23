import { Size } from "../core/isometric/draw"

export interface Frame {
    startX:number,
    startY:number,
    width:number,
    height:number
    frames:null|number,
    anchorOffset?: { x: number, y: number }; // Point in sprite (relative to its top-left) for world anchoring
}

export interface SpriteJSONData {
    spriteSheetSrc:string,
    spriteSize:number,
    img: null|HTMLImageElement
    oneSquare:{
        NW:Frame[],
        SE:Frame[]
    }
    originalSize:Size
}