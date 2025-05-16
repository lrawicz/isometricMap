import { tiles } from "./tileset";
import { mapAdministrator } from "./mapAdministrator";
import { drawBoat, drawCastle, drawSprite1x1_videogame, drawTile } from "./draw";
import { MovingObject, MovObjAdministrator } from "./MovingObjectAdministrator";
import { userSelection } from "./UserSelection";


export function drawAll() {
  for (let z = 0; z < mapAdministrator.getActiveMap().length; z++) {
  for (let y = 0; y < mapAdministrator.getActiveMap()[0].length; y++) {
  for (let x = 0; x < mapAdministrator.getActiveMap()[0][0].length; x++) {


    if(userSelection.selectedTile!==null && userSelection.selectedTile.x===x&& userSelection.selectedTile.y===y && userSelection.selectedTile.z===z)
        userSelection.drawSelectionPart1()
    
    const tipo:string|null = mapAdministrator.getActiveMap()[z][y][x]
    if(tipo !== null){

      if(tipo.match(/boat-[0-9]*/)){
        //OBJECTS
        //const boat:Entity=allObjects[Number(tipo.split("-")[1])]
        const movingObj:MovingObject =MovObjAdministrator.getAllMovingObjects()[tipo]
        //drawSprite1x1({x, y,z},"NW",movingObj.tileNW,movingObj.tileSE);
        //drawBoat({x:39, y:39,z},"NW",{length:1,width:1},movingObj.tileNW,movingObj.tileSE)
        drawTile({x:39, y:39,z},"NW",movingObj.tileNW,movingObj.tileSE)
      }else{
        //WATER OR GROUND
        const tile = tiles[tipo as keyof typeof tiles];
        
        drawTile({x, y,z},"NW",tile,tile);
      }
    }
    if(userSelection.selectedTile!==null && userSelection.selectedTile.x===x&& userSelection.selectedTile.y===y && userSelection.selectedTile.z===z)
      userSelection.drawSelectionPart2()

  }}}
  //drawCastle()
}