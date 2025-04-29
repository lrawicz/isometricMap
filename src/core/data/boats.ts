import { map01 } from "./maps/map01";

export interface Boat {
    id: string;
    position: { x: number, y: number };
    size: { width: number, height: number };
    direction:"northeast" | "nortwest" | "southeast" | "southwest"
  }
const barcosDefault:Boat[]= [
    { id: "b1", position:{x: 0, y:0},direction:"northeast",  size: { width: 1, height: 1 }},
    { id: "b2", position:{x: 13, y:3},direction:"northeast",  size: { width: 1, height: 1 }},

    { id: "b3", position:{x: 5, y: 2},  direction:"northeast",size: { width: 2, height: 3 }},

    { id: "b4", position:{x: 11, y: 2}, direction:"northeast", size: { width: 1, height: 1 }},
    { id: "b5", position:{x: 8, y: 10}, direction:"northeast", size: { width: 1, height: 1 }},

]

export function addBoats(boats: Boat[]=barcosDefault,map=map01) {
    boats.map((boat:Boat)=>{
        if(map[boat.position.y][boat.position.x] === null)
            map[boat.position.y][boat.position.x] = "boat"
    })
  }
  
  //export async function fetchBoats() {...}