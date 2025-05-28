import { tiles } from "./tileset";
import { mapAdministrator } from "./mapAdministrator";
import { MovObjAdministrator } from "./MovingObjectAdministrator";

import { userSelection } from "./UserSelection";
import { drawMultiTileObject } from "./drawMultiTileObject";
import { MovingObject } from "./types";
import { drawStaticObject } from "./drawObjects/drawStaticObject";
import { drawTile } from "./drawObjects/Done/drawTile";
import { drawObject } from "./drawObjects/drawObject";


export function drawAll() {
  for (let z = 0; z < mapAdministrator.getActiveMap().length; z++) {
  for (let y = 0; y < mapAdministrator.getActiveMap()[0].length; y++) {
  for (let x = 0; x < mapAdministrator.getActiveMap()[0][0].length; x++) {


    if(userSelection.selectedTile!==null && userSelection.selectedTile.x===x&& userSelection.selectedTile.y===y && userSelection.selectedTile.z===z)
        userSelection.drawSelectionPart1()
    
    const objectId:string|null = mapAdministrator.getActiveMap()[z][y][x]
    if(objectId !== null){

      if(objectId.match(/dynaminIObject-[0-9]*/)){
        //OBJECTS
        const entity:MovingObject =MovObjAdministrator.getAllMovingObjects()[objectId]
        //drawObject(movingObj)
        //movingObj.redimension.width = 1
        //movingObj.redimension.length = 1
        //drawMultiTileObject(movingObj)
        //drawStaticObject(movingObj)
        //drawTile(movingObj)
        entity.type = "boat"
        drawObject(entity)
        //drawTile({x:39, y:39,z},"NW",movingObj.spriteJSON.img,movingObj.spriteJSON.img)
      }else{
        //WATER OR GROUND
        const [type,spriteSelected] = objectId.split("-")
        if(type==="floor"){
          const entity:MovingObject ={
            floorType:null,
            type:"tile",
            size:{width:1,length:1},
            id:JSON.stringify({type:"floor",x,y,z}),
            lastPosition:{x,y,z},
            position:{x,y,z},
            redimension:{width:1,length:1},
            orientation:"SW",
            spriteJSON:MovObjAdministrator.objectJSONData["floor"],
            info:null,
            spriteSelected:spriteSelected,
          }
          drawObject(entity)
          //drawTile(entity)
        }
          
        // const tile = tiles[objectId as keyof typeof tiles];
        // drawTile({x, y,z},"NW",tile,tile);
      }
    }
    if(userSelection.selectedTile!==null && userSelection.selectedTile.x===x&& userSelection.selectedTile.y===y && userSelection.selectedTile.z===z)
      userSelection.drawSelectionPart2()

  }}}
  //drawCastle()
}