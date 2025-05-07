import { scale } from "./camera";

export const tileWidth=():number=>{return 64 * scale}
export const tileHeight= ():number => {return tileWidth()/2};
export const levelHeight=():number=>{return tileHeight()/2} 