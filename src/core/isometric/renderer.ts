import { isoToScreen } from "../tools/math";
import { tiles } from "./tileset";
import { isometricCtx } from "../canvas";
import { allObjects, Entity } from "../../data/boats";
import { scale } from "./camera";
import { getActiveMap } from "./map";
import { drawBoat, drawCastle, drawSprite1x1 } from "./draw";
import { TILE_HEIGHT, TILE_WIDTH } from "./types";
import { selectedTile } from "./selectedTile";


export function drawAll() {
  for (let z = 0; z < getActiveMap().length; z++) {
  for (let y = 0; y < getActiveMap()[0].length; y++) {
  for (let x = 0; x < getActiveMap()[0][0].length; x++) {
    //console.log(getActiveMap()[z][y][x])
    const tipo:string|null = getActiveMap()[z][y][x]
    if(tipo !== null){

      if(tipo.match(/object-[0-9]*/)){
        //OBJECTS
        const boat:Entity=allObjects[Number(tipo.split("-")[1])]
        //drawSprite1x1({x, y,z},"NW",boat.tileNW,boat.tileSE);
        drawBoat({x, y,z},boat.direction,boat.size,boat.tileNW,boat.tileSE)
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