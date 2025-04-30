import { getScaledSizeInPixels, isoToScreen } from "../tools/math";
import { tiles, tileSize } from "./tileset";
import { canvas, ctx } from "./canvas";
import { waterLevel } from "./data/water";
import { barcosDefault, Boat } from "./data/boats";
import { getActiveMap } from "./data/maps/actualMap";
import { camera, scale } from "./camera";

export function drawAll(maxLevel:number=5) {
const scaledTileWidth = tileSize.width * scale;
const scaledTileHeight = tileSize.height *2 * scale;
//draw water and port
const activeMap = getActiveMap()
for (let actualLevel = 1; actualLevel <= maxLevel; actualLevel++) {
    for (let y = 0; y < activeMap.length; y++) {
    //for (let y = activeMap.length - 1; y >= 0; y--) {

    //for (let y = Math.max(0, bounds.minY); y < Math.min(activeMap.length, bounds.maxY); y++) {
    for (let x = 0; x < activeMap[y].length; x++) {
        //for (let x = Math.max(0, bounds.minX); x < Math.min(activeMap[0].length, bounds.maxX); x++) {
        const tipo:string = (activeMap[y][x]===null?"water":activeMap[y][x]) as string;
        const [sx, sy] = isoToScreen({x, y},tileSize,camera,scale,canvas);
        const tile = tiles[tipo as keyof typeof tiles];

        if(tipo?.match(/boat-[0-9]*/) && actualLevel == waterLevel+1) {
            const boat:Boat=barcosDefault[Number(tipo.split("-")[1])]
                drawBoat_old(boat)
            //drawBoatStretching(boat)
            //console.log(barcosDefault[Number(tipo.split("-")[1])])
            //const scaledSize = getScaledSizeInPixels({width:3,height:2},"north")
            //let largo = 1
        }
        if((["water",null].includes(tipo)||tipo?.match(/boat-[0-9]*/))  && waterLevel<actualLevel) continue
        ctx.drawImage(
            (["water",null].includes(tipo)||tipo?.match(/boat-[0-9]*/))?tiles.water:tile,
            sx - scaledTileWidth / 2,
            sy - scaledTileHeight - ((tileSize.height / 2)  * actualLevel) *scale ,
            scaledTileWidth ,
            scaledTileHeight 
        );
    }}
}
}
function drawBoat_old(boat:Boat){
    const [sx, sy] = isoToScreen(boat.position,tileSize,camera,scale,canvas);
    const scaledTileWidth = tileSize.width * scale;
    const scaledTileHeight = tileSize.height *2 * scale;
    tileSize
    const largo = 5
    ctx.drawImage(
        tiles.boat,
        sx - (scaledTileWidth / 2),
        sy - scaledTileHeight - ((tileSize.height/2 )  * (waterLevel+1)) *scale ,
        (tileSize.width * scale) +(tileSize.width * scale)*(largo-1)*0.5,
        tileSize.height *2 * scale 
    );
}

export function drawBoatStretching(
    boat: Boat,
  ) {
    const [screenX, screenY] = isoToScreen(
      boat.position,
      tileSize,
      camera,
      scale,
      canvas
    );
  
    // 1. Calcular el tamaño visual en píxeles
    const pixelWidth = tileSize.width * Math.max(boat.size.width, 1) * scale;
    const pixelHeight = tileSize.height * Math.max(boat.size.height, 1) * 2 * scale;
  
    // 2. Calcular el ángulo de inclinación según tamaño
    // (width domina en X, height domina en Y)
    const angle = Math.atan2(
      boat.size.height * tileSize.height,
      boat.size.width * tileSize.width
    );
  
    ctx.save();
    ctx.translate(screenX, screenY);
    ctx.rotate(-angle); // invertimos para alinear a la visión northeast
  
    // 3. Dibujar centrando el barco en su base
    ctx.drawImage(
      tiles.boat,
      -pixelWidth / 2,
      -pixelHeight,
      pixelWidth,
      pixelHeight
    );
  
    ctx.restore();
  }
function drawAngledBoat(boat:Boat) {
    const [sx, sy] = isoToScreen(boat.position,tileSize,camera,scale,canvas);
    const scaledTileWidth = tileSize.width * scale;
    const scaledTileHeight = tileSize.height *2 * scale;

    const pxWidth = tileSize.width * boat.size.width * scale;
    const pxHeight = tileSize.height * 2 * scale;
  
    // Calcular ángulo de inclinación visual
    const angle = Math.atan2(boat.size.height, boat.size.width);
  
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(angle);
  
    ctx.drawImage(
      tiles.boat,
      -pxWidth / 2,
      -pxHeight,
      //sx - (scaledTileWidth / 2),
      //sy - scaledTileHeight - ((tileSize.height/2 )  * (waterLevel+1)) *scale ,
      pxWidth,
      pxHeight
    );
  
    ctx.restore();
  }