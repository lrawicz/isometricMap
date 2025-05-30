import { tiles } from "./tileset";
import { mapAdministrator } from "./mapAdministrator";
import { ObjAdministrator } from "./objectAdministrator";

import { userSelection } from "./UserSelection";
import { MovingObject } from "./types";
import { drawObject } from "./drawObjects/drawObject";


export function drawAll() {
  for (let z = 0; z < mapAdministrator.getActiveMap().length; z++) {
  for (let y = 0; y < mapAdministrator.getActiveMap()[0].length; y++) {
  for (let x = 0; x < mapAdministrator.getActiveMap()[0][0].length; x++) {


    if(userSelection.selectedTile!==null && userSelection.selectedTile.x===x&& userSelection.selectedTile.y===y && userSelection.selectedTile.z===z)
        userSelection.drawSelectionPart1()
    
    const objectId:string|null = mapAdministrator.getActiveMap()[z][y][x]
    if(objectId !== null){
      const [type,spriteSelected] = objectId.split("-")
      if(type==="floor"){
        //WATER OR GROUND
          const entity:MovingObject ={
            floorType:null,
            type:"floor",
            size:{width:1,length:1},
            id:JSON.stringify({type:"floor",x,y,z}),
            lastPosition:{x,y,z},
            position:{x,y,z},
            orientation:"SW",
            info:null,
            spriteSelected:spriteSelected,
          }
          drawObject(entity);
      }else{
        //OBJECTS
        const entity:MovingObject =ObjAdministrator.getAllMovingObjects()[objectId]
        //entity.type = "boat"
        drawObject(entity)

      }
          
        // const tile = tiles[objectId as keyof typeof tiles];
        // drawTile({x, y,z},"NW",tile,tile);
    }
    
    if(userSelection.selectedTile!==null && userSelection.selectedTile.x===x&& userSelection.selectedTile.y===y && userSelection.selectedTile.z===z)
      userSelection.drawSelectionPart2()

  }}}
  //drawCastle()
}