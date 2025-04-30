import { getActiveMap, setActiveMap } from "./maps/actualMap";
import { map01 } from "./maps/map01";

export interface Boat {
    id: string;
    position: { x: number, y: number };
    size: { width: number, height: number };
    direction:"northeast" | "northwest" | "southeast" | "southwest"
  }
export const barcosDefault:Boat[]= [
    { id: "b1", position:{x: 0, y:0},direction:"northeast",  size: { width: 1, height: 3 }},
    { id: "b2", position:{x: 0, y:6},direction:"northeast",  size: { width: 1, height: 1 }},

    { id: "b3", position:{x: 7, y: 0},  direction:"northeast",size: { width: 2, height: 3 }},

    { id: "b4", position:{x: 11, y: 2}, direction:"northeast", size: { width: 1, height: 1 }},
    { id: "b5", position:{x: 8, y: 10}, direction:"northeast", size: { width: 1, height: 1 }},

]

export function addBoats(boats: Boat[]=barcosDefault) {
  return false
  let map= getActiveMap()
  for (let index = 0; index < boats.length; index++) {
    const boat:Boat = boats[index];
    if(map[boat.position.y][boat.position.x] === null)
      map[boat.position.y][boat.position.x] = `boat-${index}`
  }
  setActiveMap(map)
  }

  
  //export async function fetchBoats() {...}