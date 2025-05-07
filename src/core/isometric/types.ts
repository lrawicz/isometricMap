import { scale } from "./camera";

export type Direction = "NW" | "NE" | "SE" | "SW";


const dirVec: Record<Direction, { dx: number; dy: number }> = {
  NE: { dx:  1, dy: -1 },
  NW: { dx: -1, dy: -1 },
  SE: { dx:  1, dy:  1 },
  SW: { dx: -1, dy:  1 }
};
export const tileWidth=():number=>{return 64 * scale}
export const tileHeight= ():number => {return tileWidth()};
export const levelHeight=():number=>{return tileHeight()/2} 