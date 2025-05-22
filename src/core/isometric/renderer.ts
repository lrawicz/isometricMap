import { tiles } from "./tileset";
import { mapAdministrator } from "./mapAdministrator";
import { drawBoat, drawCastle, drawObject, drawSprite1x1_videogame, drawTile } from "./draw";
import { MovingObject, MovObjAdministrator } from "./MovingObjectAdministrator";
import { userSelection } from "./UserSelection";


export function drawAll() {
  for (let z = 0; z < mapAdministrator.getActiveMap().length; z++) {
  for (let y = 0; y < mapAdministrator.getActiveMap()[0].length; y++) {
  for (let x = 0; x < mapAdministrator.getActiveMap()[0][0].length; x++) {


    if(userSelection.selectedTile!==null && userSelection.selectedTile.x===x&& userSelection.selectedTile.y===y && userSelection.selectedTile.z===z)
        userSelection.drawSelectionPart1()
    
    const objectId:string|null = mapAdministrator.getActiveMap()[z][y][x]
    if(objectId !== null){

      if(objectId.match(/boat-[0-9]*/)){
        //OBJECTS
        const movingObj:MovingObject =MovObjAdministrator.getAllMovingObjects()[objectId]
        drawObject(movingObj)
        //drawTile({x:39, y:39,z},"NW",movingObj.spriteJSON.img,movingObj.spriteJSON.img)
      }else{
        //WATER OR GROUND
        const tile = tiles[objectId as keyof typeof tiles];
        
        drawTile({x, y,z},"NW",tile,tile);
      }
    }
    if(userSelection.selectedTile!==null && userSelection.selectedTile.x===x&& userSelection.selectedTile.y===y && userSelection.selectedTile.z===z)
      userSelection.drawSelectionPart2()

  }}}
  //drawCastle()
}