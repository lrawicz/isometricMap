import { tiles } from "./tileset";
import { allObjects, Entity } from "../../data/boats";
import { mapAdministrator } from "./mapAdministrator";
import { drawBoat, drawCastle, drawSprite1x1 } from "./draw";
import { selectedTile } from "./selectedTile";
import { MovingObject, MovObjAdministrator } from "./MovingObjectAdministrator";


export function drawAll() {
  for (let z = 0; z < mapAdministrator.getActiveMap().length; z++) {
  for (let y = 0; y < mapAdministrator.getActiveMap()[0].length; y++) {
  for (let x = 0; x < mapAdministrator.getActiveMap()[0][0].length; x++) {
    //console.log(getActiveMap()[z][y][x])
    
    const tipo:string|null = mapAdministrator.getActiveMap()[z][y][x]
    if(tipo !== null){

      if(tipo.match(/boat-[0-9]*/)){
        //OBJECTS
        //const boat:Entity=allObjects[Number(tipo.split("-")[1])]
        const movingObj:MovingObject =MovObjAdministrator.getAllMovingObjects()[tipo]
        //drawSprite1x1({x, y,z},"NW",movingObj.tileNW,movingObj.tileSE);
        drawBoat({x:x, y:y,z:z},"NW",{length:1,width:1},movingObj.tileNW,movingObj.tileSE)
      }else{
        //WATER OR GROUND
        const tile = tiles[tipo as keyof typeof tiles];
        drawSprite1x1({x, y,z},"NW",tile,tile);
      }
    }
    if(selectedTile.x===x&& selectedTile.y===y && selectedTile.z===z){
      drawSprite1x1({x, y,z:z},"NW",tiles.star,tiles.star);
    }

  }}}
drawCastle()
}