import { scale } from "./camera";

export type Direction = "NW" | "NE" | "SE" | "SW";


const dirVec: Record<Direction, { dx: number; dy: number }> = {
  NE: { dx:  1, dy: -1 },
  NW: { dx: -1, dy: -1 },
  SE: { dx:  1, dy:  1 },
  SW: { dx: -1, dy:  1 }
};
export const TILE_WIDTH = 64;
export const TILE_HEIGHT = 64;
export const LEVEL_HEIGHT = TILE_HEIGHT/2 *scale; 