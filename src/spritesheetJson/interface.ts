import { isoSize } from "../core/isometric/types";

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
        SW?:Pick<Frame,"anchorOffset">[],
        INDS?:Frame[]
        INDI?:Frame[]
    }
    >
}