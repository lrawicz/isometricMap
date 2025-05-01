import { tiles } from "../tileset";
import { getActiveMap, setActiveMap } from "./maps/actualMap";
import { map01 } from "./maps/map01";

export interface Boat {
    id: string;
    position: { x: number, y: number };
    baseSize: { width: number, height: number };
    redimension?: number;
    direction:"NE" | "NW" | "SE" | "SW",
    tileNW:any
    tileSE:any
  }
export const barcosDefault:Boat[]= [
    { id: "b1", position:{x:38, y:38},direction:"SE",  baseSize: { width: 1, height: 2 }, tileNW:tiles.superLanchaNW,tileSE:tiles.superLanchaSE},
    { id: "b2", position:{x:36, y:36},direction:"SE",  baseSize: { width: 1, height: 3 }, tileNW:tiles.shipNW,tileSE:tiles.shipSE},
    // { id: "b2", position:{x: 0, y:6},direction:"northeast",  baseSize: { width: 1, height: 1 }},

    // { id: "b3", position:{x: 7, y: 0},  direction:"northeast",baseSize: { width: 2, height: 3 }},

    // { id: "b4", position:{x: 11, y: 2}, direction:"northeast", baseSize: { width: 1, height: 1 }},
    // { id: "b5", position:{x: 8, y: 10}, direction:"northeast", baseSize: { width: 1, height: 1 }},

]

export function addBoats(boats: Boat[]=barcosDefault) {
  let map= getActiveMap()
  for (let index = 0; index < boats.length; index++) {
    const boat:Boat = boats[index];
    if(map[boat.position.y][boat.position.x] === null)
      map[boat.position.y][boat.position.x] = `object-${index}`
  }
  setActiveMap(map)
  }

  
  //export async function fetchBoats() {...}