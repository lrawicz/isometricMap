import { scale } from "./camera";

export const isometricType:"videogame"|"real" = "real"

//REAL
export const tileRealSize=():number=>{return 128 * scale}


// VIDEOGAME
export const tileWidth=():number=>{return 64 * scale}
export const tileHeight= ():number => {return tileWidth()/2};
export const levelHeight=():number=>{return tileHeight()} 