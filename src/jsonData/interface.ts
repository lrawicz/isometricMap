import { Size } from "../core/isometric/draw"

export interface Frame {
    startX:number,
    startY:number,
    width:number,
    height:number
    frames:null|number    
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