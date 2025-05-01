import { isoToScreen } from "../tools/math";
import { tiles, tileSize } from "./tileset";
import { ctx } from "./canvas";
import { maxLevel, waterLevel } from "./data/water";
import { barcosDefault, Boat } from "./data/boats";
import { getActiveMap } from "./data/maps/actualMap";
import { scale } from "./camera";
type Compas = "NE" | "NW" | "SE" | "SW";

const dirVec: Record<Compas, { dx: number; dy: number }> = {
  NE: { dx:  1, dy: -1 },
  NW: { dx: -1, dy: -1 },
  SE: { dx:  1, dy:  1 },
  SW: { dx: -1, dy:  1 }
};

export function drawAll() {
  const scaledTileWidth = tileSize.width * scale;
  const scaledTileHeight = tileSize.height *2 * scale;
  //draw water and port
  const activeMap = getActiveMap()
  for (let actualLevel = 1; actualLevel <= maxLevel; actualLevel++) {
      for (let y = 0; y < activeMap.length; y++) {
      for (let x = 0; x < activeMap[y].length; x++) {
          const tipo:string = (activeMap[y][x]===null?"water":activeMap[y][x]) as string;
          const [sx, sy] = isoToScreen({x, y,z:actualLevel});
          const tile = tiles[tipo as keyof typeof tiles];

          if(tipo?.match(/object-[0-9]*/) && actualLevel == waterLevel+1) {
              const boat:Boat=barcosDefault[Number(tipo.split("-")[1])]
              //console.log(Number(tipo.split("-")[1]))
                  drawDynamicObject(boat,waterLevel)
          }
          if((["water",null].includes(tipo)||tipo?.match(/object-[0-9]*/))  && waterLevel<actualLevel) continue
          //set tile to draw
          let tileToDraw:any = ["water",null].includes(tipo)||tipo?.match(/object-[0-9]*/) ? tiles.water:tile
          ctx.drawImage(
              tileToDraw,
              sx,
              sy,
              scaledTileWidth,
              scaledTileHeight 
          );
      }}
  }


}
//hardcoded
function drawDynamicObject(boat:Boat,z:number){
  let position = {
    ...boat.position,
    z
  }
  const multiSize = boat.baseSize.height -1
  switch(boat.direction){
    case "NE":
      if(boat.baseSize.height===3){
        position.x =  position.x+0.6
        position.y =  position.y-1.7
      }
      if(boat.baseSize.height===2){
        position.x =  position.x+0.5
        position.y =  position.y-0.6
      }
      break;
    case "NW":
      if(boat.baseSize.height===3){
        position.x =  position.x-2.2
        position.y =  position.y
      }
      if(boat.baseSize.height===2){
        position.x =  position.x-1.2
        position.y =  position.y
      }
      
      break;
    case "SE":
      if(boat.baseSize.height===3){
        position.y =  position.y-0.1
      }
      if(boat.baseSize.height===2){
        position.y =  position.y-0.3
        position.x =  position.x-0.2
      }
      break;
    case "SW":
      if(boat.baseSize.height===3){
        position.y =  position.y+0.5
        position.x =  position.x+0.4
      }
      if(boat.baseSize.height===2){
        position.x =  position.x+0.2
        position.y =  position.y+0.3
      }
      break;
  }
  const flip = boat.direction === "NE" || boat.direction === "SW";
  const tile = ["NE","NW"].includes(boat.direction)?boat.tileNW:boat.tileSE

  const [dx, dy] = isoToScreen(position);
  const scaledTileWidth = tileSize.width*scale;
  const scaledTileHeight = tileSize.height*scale;
   if(flip){
     ctx.save();
     ctx.translate(dx + scaledTileWidth / 2,  dy + scaledTileHeight / 2);
     ctx.scale(-1, 1);
     ctx.drawImage(
      tile,
      -scaledTileWidth / 2,
      -scaledTileHeight / 2,
      scaledTileWidth *(1 +0.5*multiSize),
      scaledTileHeight *(1 +0.5*multiSize)
    );
     ctx.restore();
   }else{
     ctx.drawImage(
       tile,
       dx,
       dy + scaledTileHeight/2 ,
       scaledTileWidth *(1 +0.5*multiSize),
       scaledTileHeight *(1 +0.5*multiSize)
     );

   }
}