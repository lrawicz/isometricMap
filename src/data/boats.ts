import { getActiveMap, setActiveMap } from "../core/map";
import { tiles } from "../core/tileset";
//import { getActiveMap, setActiveMap } from "./maps/actualMap";

import { groundLevel, maxZLevel, waterLevel } from "./Zlevel";

export interface Entity {
    id: string;
    position: { x: number, y: number };
    baseSize: { width: number, height: number };
    size:{beam:number,length:number}
    redimension?: number;
    direction:"NE" | "NW" | "SE" | "SW",
    overTile:"water"|"land"
    tileNW:any
    tileSE:any
  }
export const allObjects:Entity[]= [
     { id: "boat", overTile:"water"    ,position:{y:38, x:38},size:{beam:1,length:1},direction:"SE",  baseSize: { width: 1, height: 1 }, tileNW:tiles.boatNW,tileSE:tiles.boatSE},
     //{ id: "boat", overTile:"water"    ,position:{y:33, x:38},size:{beam:1,length:2},direction:"NW",  baseSize: { width: 1, height: 2 }, tileNW:tiles.boatNW,tileSE:tiles.boatSE},
     //{ id: "boat", overTile:"water"    ,position:{y:35, x:38},size:{beam:2,length:2},direction:"NW",  baseSize: { width: 2, height: 2 }, tileNW:tiles.boatNW,tileSE:tiles.boatSE},
     //{ id: "yatch-002",overTile:"water",position:{y:37, x:38},direction:"SE",  baseSize: { width: 1, height: 1 }, tileNW:tiles.yatchNW,tileSE:tiles.yatchSE},
     //{ id: "ship",overTile:"water"     ,position:{y:39, x:38},direction:"SE",  baseSize: { width: 1, height: 3 }, tileNW:tiles.shipNW,tileSE:tiles.shipSE},
    //{ id: "boat", overTile:"water"    ,position:{x:35, y:39},direction:"NW",  baseSize: { width: 1, height: 1 }, tileNW:tiles.boatNW,tileSE:tiles.boatSE},
    //{ id: "yatch-002",overTile:"water",position:{x:36, y:39},direction:"SE",  baseSize: { width: 1, height: 1 }, tileNW:tiles.yatchNW,tileSE:tiles.yatchSE},
    //{ id: "ship",overTile:"water"     ,position:{x:37, y:39},direction:"SE",  baseSize: { width: 1, height: 3 }, tileNW:tiles.shipNW,tileSE:tiles.shipSE},

    // { id: "boat", overTile:"water"    ,position:{y:36, x:38},direction:"NW",  baseSize: { width: 1, height: 1 }, tileNW:tiles.boatNW,tileSE:tiles.boatSE},
    // { id: "yatch-002",overTile:"water",position:{y:37, x:38},direction:"SE",  baseSize: { width: 1, height: 1 }, tileNW:tiles.yatchNW,tileSE:tiles.yatchSE},
    // { id: "ship",overTile:"water"     ,position:{y:38, x:38},direction:"SE",  baseSize: { width: 1, height: 3 }, tileNW:tiles.shipNW,tileSE:tiles.shipSE},
    

]

export function addObjects() {
  let map= getActiveMap()
  allObjects.map((entitiy,index)=>{
    //console.log(entitiy)
    let z = entitiy.overTile === "water"? waterLevel:groundLevel
    z ++
    if(z<maxZLevel){
      map[z][entitiy.position.y][entitiy.position.x] = `object-${index}`
    }
  })
  console.log(map)
  setActiveMap([...map])
}

  
  //export async function fetchBoats() {...}