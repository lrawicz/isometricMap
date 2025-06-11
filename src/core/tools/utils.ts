import { isoSize, Orientation } from "../isometric/interfaces";


// -----------------------------------------------------------
// vector unitario de avance por loseta según el rumbo


// -----------------------------------------------------------
export const DIR_VEC: Record<Orientation, { dx: number; dy: number }> = {
  NE: { dx:  1, dy: -1 },
  SE: { dx:  1, dy:  1 },
  SW: { dx: -1, dy:  1 },
  NW: { dx: -1, dy: -1 },
};

/**
 * Given the real hull size (length × beam) and direction,
 * returns how many tiles the sprite spans on the screen:
 *   – `horz`: number of tiles it occupies along the "isometric" X axis
 *   – `vert`: number of tiles it occupies along the "isometric" Y axis
 *
 * Examples:
 *   size = { length: 3, width: 1 }
 *          dir  "NE" → { horz: 3, vert: 1 }
 *          dir  "SE" → { horz: 1, vert: 3 }
 *
 *   size = { length: 2, width: 2 }
 *          dir  "NW" → { horz: 2, vert: 2 }  // square, looks the same
 */
export function footprintSpan(
  { length, width }: isoSize,
  dir: Orientation
): { horz: number; vert: number } {

  // For directions moving right (NE/NW), length projects onto screen X, width onto screen Y.
  if (dir === "NE" || dir === "NW") {
    return { horz: length, vert: width };
  }

  // For directions moving left (SE/SW) occurs the opposite:
  // length projects onto screen Y and width onto screen X.
  return { horz: width, vert: length };
}