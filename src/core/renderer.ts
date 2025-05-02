import { isoToScreen } from "../tools/math";
import { tiles } from "./tileset";
import { ctx } from "./canvas";
import { allObjects, Entity } from "./data/boats";
import { scale } from "./camera";
import { getActiveMap } from "./map";
import { drawSprite1x1 } from "./draw";
import { TILE_HEIGHT, TILE_WIDTH } from "./types";


export function drawAll() {
  for (let z = 0; z < getActiveMap().length; z++) {
  for (let y = 0; y < getActiveMap()[0].length; y++) {
  for (let x = 0; x < getActiveMap()[0][0].length; x++) {
    //console.log(getActiveMap()[z][y][x])
    const tipo:string|null = getActiveMap()[z][y][x]
    if(tipo === null)continue
    if(tipo.match(/object-[0-9]*/)){
      //OBJECTS
      const boat:Entity=allObjects[Number(tipo.split("-")[1])]
      drawSprite1x1({x, y,z},"NW",boat.tileNW,boat.tileSE);
    }else{
      //WATER OR GROUND
      const tile = tiles[tipo as keyof typeof tiles];
      drawSprite1x1({x, y,z},"NW",tile,tile);
    }
  }}}




  // for (let actualLevel = 1; actualLevel <= maxLevel; actualLevel++) {
  //     for (let y = 0; y < activeMap.length; y++) {
  //     for (let x = 0; x < activeMap[y].length; x++) {
  //         const tipo:string = (activeMap[y][x]===null?"water":activeMap[y][x]) as string;
  //         const tile = tiles[tipo as keyof typeof tiles];

  //         if(tipo?.match(/object-[0-9]*/) && actualLevel == waterLevel+1) {
  //             const boat:Boat=barcosDefault[Number(tipo.split("-")[1])]
  //             //console.log(Number(tipo.split("-")[1]))
  //                 //drawDynamicObject(boat,waterLevel)
  //                 // Barco pequeño (1 loseta)
  //                 //
  //                 if(boat.baseSize.height ===1){
  //                   drawSprite1x1({...boat.position,z:waterLevel},boat.direction,boat.tileNW,boat.tileSE);
  //                 }else{
  //                   drawLongBoat( boat.tileNW, boat.position, { tilesLong: boat.baseSize.height, z: waterLevel });
  //                 }
  //         }
  //         if((["water",null].includes(tipo)||tipo?.match(/object-[0-9]*/))  && waterLevel<actualLevel) continue
  //         //set tile to draw
  //         let tileToDraw:any = ["water",null].includes(tipo)||tipo?.match(/object-[0-9]*/) ? tiles.water:tile
  //         const [sx, sy] = isoToScreen({x, y,z:actualLevel});
  //         drawSprite1x1({x, y,z:actualLevel},"NW",tileToDraw,tileToDraw);

  //         // ctx.drawImage(
  //         //     tileToDraw,
  //         //     sx,
  //         //     sy,
  //         //     scaledTileWidth,
  //         //     scaledTileHeight 
  //         // );
  //     }}
  // }


}
//hardcoded
function drawDynamicObject(boat:Entity,z:number){
  let position = {
    ...boat.position,
    z
  }
  const multiSize = boat.baseSize.height -1
  //boat.direction = "SE"
  boat.direction = "NE" //
  const flip = ["NE","SW"].includes(boat.direction)
  const tile:HTMLImageElement = ["NE","NW"].includes(boat.direction)?boat.tileNW:boat.tileSE
  //THE NEXT LINES ARE HARDCODED, AND SHOULD BE CHANGED
  //console.log(tile.height/tile.width) //(2/3) 0.6912
  switch(boat.direction){
    case "NE":
      if(boat.baseSize.height===3){
        position.x =  position.x+0.5
        position.y =  position.y-1.7
      }
      if(boat.baseSize.height===2){
        position.x =  position.x+0.5
        position.y =  position.y-0.7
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

  const [dx, dy] = isoToScreen_old(position);
  const scaledTileWidth = TILE_WIDTH*scale;
  const scaledTileHeight = TILE_HEIGHT*scale;
   if(flip){
     ctx.save();
     ctx.translate(dx + scaledTileWidth / 2,  dy + scaledTileHeight / 2);
     ctx.scale(-1, 1);
     ctx.drawImage(
      tile,
      -scaledTileWidth / 2 ,
      -scaledTileHeight / 2,
      scaledTileWidth *(1 +(tile.height/tile.width)),
      scaledTileHeight  *(1 +(tile.height/tile.width))
      //scaledTileWidth *(1 +0.5*multiSize),
      //scaledTileHeight *(1 +0.5*multiSize)
    );
     ctx.restore();
   }else{
    let size = 1
    let tmp01 = TILE_WIDTH / tile.width
    let tmp02 = TILE_HEIGHT /tile.height
    tmp01 = 1
    tmp02 = 1
    //console.log(tmp)
     ctx.drawImage(
       tile,
       dx,
       dy + scaledTileHeight/2 ,
       scaledTileWidth  *(1+(tile.height/tile.width)),
       scaledTileHeight  *(1+(tile.height/tile.width))
     );

   }
}
function drawDynamicObject_2(boat: Entity, z: number) {
  /* ----------  A. tamaño en pantalla  ---------- */
  const extra  = boat.baseSize.height - 1;          // L-1
  const wBase  = TILE_WIDTH  * scale;               // tileW·scale
  const hBase  = TILE_HEIGHT * 2 * scale;           // 2·tileH·scale

  const drawW  = wBase * (1 + 0.5 * extra);             // ancho final
  const drawH  = hBase * (1 + 0.5 * extra);             // alto  final

  /* ----------  B. posición base (casilla “proa”) ---------- */
  const [sx, sy] = isoToScreen({ ...boat.position, z });

  /* ----------  C. desplazamiento por longitud y dirección ---------- */
  const dxStep = 0.5 * TILE_WIDTH  * scale;         // ½·tileW·scale
  const dyStep = 0.5 * TILE_HEIGHT * scale;         // ½·tileH·scale

  let drawX = sx;
  let drawY = sy;
  switch (boat.direction) {
    case "NE":
      drawX +=  dxStep * extra;
      drawY -=  dyStep * extra;
      break;
    case "NW":
      drawX -=  dxStep * extra;
      drawY -=  dyStep * extra;
      break;
    case "SE":
      drawX +=  dxStep * extra;
      drawY +=  dyStep * extra;
      break;
    case "SW":
      drawX -=  dxStep * extra;
      drawY +=  dyStep * extra;
      break;
  }
  /* ----------  D. set correct tile ---------- */
  const tile = ["NE","NW"].includes(boat.direction)?boat.tileNW:boat.tileSE

  /* ----------  E. flip horizontal cuando el sprite “mira” al oeste ---------- */
  const flip = boat.direction === "NE" || boat.direction === "SW";

  /* ----------  F. dibujar ---------- */
  if (flip) {
    ctx.save();
    ctx.translate(drawX + drawW / 2, drawY + drawH / 2);
    ctx.scale(-1, 1);                      // voltear horizontal
    ctx.drawImage(tile, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  } else {
    ctx.drawImage(tile, drawX, drawY, drawW, drawH);
  }
}

/** Dibuja un barco que mide 1×L casillas en la diagonal. */
function drawDynamicObject_3(boat: Entity, z = 0) {
  const extra   = boat.baseSize.height - 1;     // casillas extra
  const v       = dirVec[boat.direction];           // vector de la diagonal

  /* --- A · Pivot (centro geométrico del sprite) ------------------------ */
  const pivotX  = boat.position.x + v.dx * extra / 2;
  const pivotY  = boat.position.y + v.dy * extra / 2;

  const [cx, cy] = isoToScreen({ x: pivotX, y: pivotY, z });

  /* --- B · Tamaño del sprite en píxeles -------------------------------- */
  const baseW   = TILE_WIDTH  * scale;    // tileW·scale
  const baseH   = TILE_HEIGHT * 2 * scale;
  const drawW   = baseW * (1 + extra);        // L casillas horizontales
  const drawH   = baseH;                      // alto no cambia

  /* --- C · Flip si el barco mira hacia la izquierda -------------------- */
  const needFlip = boat.direction === "NE" || boat.direction === "SW";
  /* ----------  X. set correct tile ---------- */
  const tile = ["NE","NW"].includes(boat.direction)?boat.tileNW:boat.tileSE

  ctx.save();
  if (needFlip) {
    ctx.translate(cx, cy);
    ctx.scale(-1, 1);
    ctx.drawImage(tile, -drawW / 2, -drawH, drawW, drawH);
  } else {
    ctx.translate(cx, cy);
    ctx.drawImage(tile, -drawW / 2, -drawH, drawW, drawH);
  }
  ctx.restore();
}



interface BoatOptions {
  tilesLong: number;   // cuántas losetas de largo ocupa
  z?: number;          // nivel z (por defecto 0)
}

function drawLongBoat(
  img: HTMLImageElement,
  gridPos: { x: number; y: number }, // loseta de popa (parte “de atrás”)
  opt: BoatOptions
) {
  const { tilesLong, z = 0 } = opt;

  // 1. Punto de anclaje = popa (la loseta “de atrás”)
  const isoPos = { x: gridPos.x, y: gridPos.y, z };

  const [sx, sy] = isoToScreen(isoPos);

  // 2. Caja destino: ancho = N * widthLoseta, alto = ancho / 2
  const boxW = tilesLong * TILE_WIDTH * scale;
  const boxH = boxW / 2;

  // 3. Escalado manteniendo proporción del PNG
  const factor = getScaleToFit(img.width, img.height, boxW, boxH);

  const dW = img.width * factor;
  const dH = img.height * factor;

  // 4. Desplazar el barco hacia adelante en isométrico
  //    Si ocupa N losetas, su centro no está en la popa sino en medio
  const dx = sx + ((tilesLong - 1) * TILE_WIDTH * scale) / 2 - dW / 2;
  const dy = sy - dH; // bottom-center

  ctx.drawImage(img, dx, dy, dW, dH);
}