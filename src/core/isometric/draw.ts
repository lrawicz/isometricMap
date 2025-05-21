import { groundLevel } from "../../data/Zlevel";
import { getScaleToFit } from "../tools/math";
import { isometricCtx } from "../canvas";
import { tiles } from "./tileset";
import { Direction } from "./types";
import { isometricType, tileHeight, tileRealSize, tileWidth } from "./tileSize";
import { isoToScreen } from "../tools/isoToScreen";
import { scale } from "./camera";
import { MovingObject } from "./MovingObjectAdministrator";

export interface Size {
  /** Nº de losetas desde la popa hasta la proa                       */
  length: number;
  /** Nº de losetas de manga (babor‑estribor). Normalmente 1 ó 2      */
  width:   number;
}
export interface Position{
  x:number,
  y:number,
  z:number
}
export function drawObject(entity:MovingObject){
  const originX = entity.spriteJSON.oneSquare.NW[0].startX
  const originY = entity.spriteJSON.oneSquare.NW[0].startY
  const originW = entity.spriteJSON.oneSquare.NW[0].width
  const originH = entity.spriteJSON.oneSquare.NW[0].height
  //console.log(entity.position)
  let [dx,dy] =isoToScreen({x:entity.position.x,y:entity.position.y,z:waterLevel+1})
  if(entity.spriteJSON.img === null) return true
  dx = dx -128/2*scale + 128/4*scale
  dy = dy - 128/2*scale - 128/8*scale
  //console.log(originX,originY,originW,originH)
  isometricCtx.drawImage(
      entity.spriteJSON.img, 
      originX,originY,originW,originH,
      dx, dy, 128/2*scale, 128/2*scale);
}

export function drawTile(position: { x: number; y: number; z: number },
  direction: Direction,
  tileNW: HTMLImageElement|null,
  tileSE: HTMLImageElement|null){
    if(tileNW ===null||tileSE===null) return null
    switch (isometricType){
      case "real":
        drawSprite1x1_real(position,direction,tileNW,tileSE)
        break;
      case "videogame":
        drawSprite1x1_videogame(position,direction,tileNW,tileSE)
        break;

    }
}
export function drawSprite1x1_real(
  position: { x: number; y: number; z: number },
  direction: Direction,
  tileNW: HTMLImageElement,
  tileSE: HTMLImageElement
) {
  if(tileNW === null || tileSE === null) return null
  let [dx, dy] = isoToScreen(position); // <- usa proyección real
  const tile: HTMLImageElement =tileNW

  // En isometría real, todos los ejes tienen la misma escala, pero proyectados a 30°
  const boxW = tileRealSize(); // usamos una constante de unidad real
  const boxH = tileRealSize();

  let factor = getScaleToFit(tile.width, tile.height, boxW, boxH);
  
  let dW = tile.width *Math.sqrt(3)* factor
  let dH = tile.height *Math.sqrt(3)* factor 
  isometricCtx.drawImage(tile, dx, dy, dW, dH);
  drawSquare(dx,dy)
}




export function drawSprite1x1_videogame(
    position: { x: number; y: number; z: number },
    direction: Direction,
    tileNW: HTMLImageElement,
    tileSE: HTMLImageElement
  ) {
    const [sx, sy] = isoToScreen(position);
  
    // ¿hay que espejar?
    const flip  = ["NE", "SW"].includes(direction);
    const tile: HTMLImageElement =
      ["NE", "NW"].includes(direction) ? tileNW : tileSE;
  
    // Caja 2 : 1 (ya con escala global)
    const boxW = tileWidth();
    const boxH = tileHeight();
  
    // Escalamos la imagen para que encaje en la caja manteniendo proporción
    const factor = getScaleToFit(tile.width, tile.height, boxW, boxH);
    const dW = tile.width  * factor;
    const dH = tile.height * factor;
  
    // Posición destino (bottom‑center anclado al suelo)
    const dx = sx - dW / 2;
    const dy = sy - dH;
  
    isometricCtx.save();
  
    if (flip) {
      // Invertimos el eje X alrededor del centro de la loseta
      isometricCtx.translate(dx + dW / 2, 0); // trasladamos al centro
      isometricCtx.scale(-1, 1);              // espejado
      isometricCtx.translate(- (dx + dW / 2), 0); // volvemos
  
      isometricCtx.drawImage(tile, dx, dy, tileWidth(), tileHeight()*2);
    } else {
      isometricCtx.drawImage(tile, dx, dy, tileWidth(), tileHeight()*2);
    }
  
    isometricCtx.restore();
  }



// -----------------------------------------------------------
// vector unitario de avance por loseta según el rumbo
// -----------------------------------------------------------
const DIR_VEC: Record<Direction, { dx: number; dy: number }> = {
  NE: { dx:  1, dy: -1 },
  SE: { dx:  1, dy:  1 },
  SW: { dx: -1, dy:  1 },
  NW: { dx: -1, dy: -1 },
};

// -----------------------------------------------------------
// Dibuja un barco cuyo ancla es la POPA (bottom‑center del tile)
// -----------------------------------------------------------
export function drawBoat(
  position:   { x: number; y: number; z: number }, // loseta de la popa
  direction:  Direction,
  size:       Size,
  tileNW:     HTMLImageElement,
  tileSE:     HTMLImageElement
) {
  // position.x= 37
  // position.y= 37
  // size.length =4
  // size.width =3
  // direction = "NW"
  /* 1 — pantallazo de la POPA (ancla vertical) */
  const [sternX, sternY] = isoToScreen(position);

  //drawSquare(sternX, sternY)
  /* 2 — calculamos el CENTRO del footprint  ------------------------- */
  const v               = DIR_VEC[direction];               // vector avance
  const halfLen         = (size.length - 1) / 2;            // desplazamiento medio
  const halfWidth        = (size.width   - 1) / 2;

  // vector perpendicular para la manga (gira 90° => (dy,‑dx) )
  const p               = { dx: v.dy, dy: -v.dx };

  const centerTileX     = position.x + v.dx * halfLen + p.dx * halfWidth;
  const centerTileY     = position.y + v.dy * halfLen + p.dy * halfWidth;
  let [centerX]       = isoToScreen({ x: centerTileX, y: centerTileY, z: position.z });

  /* 3 — sprite, flip, caja destino ---------------------------------- */
  const flip = direction === "NE" || direction === "SW";
  const tile = direction === "NE" || direction === "NW" ? tileNW : tileSE;

  const { horz, vert } = footprintSpan(size, direction);      // igual que antes
  const boxW =  tileWidth() *horz;
  const boxH = tileHeight() * vert;

  const factor = getScaleToFit(tile.width, tile.height, boxW, boxH);
  let dW = tile.width  * factor;
  let dH = tile.height * factor;

  /* 4 — posición final:             *
   *     X centrado en centreX       *
   *     Y apoyado en sternY         */
  let dx = centerX //- dW / 2;
  let dy = sternY //+dH //- dH ;
  

  isometricCtx.save();
  if (flip) {
    isometricCtx.translate(dx + dW / 2, 0);
    isometricCtx.scale(-1, 1);
    isometricCtx.translate(-(dx + dW / 2), 0);
  }
  switch(size.length){
    case 1:
      dW = dW *3/4//*2/4
      dH = dH *3/4//*2/4
      dx = dx //-dH//* 3/2
      dy = dy //*3/2
      break;
    case 2:
      dx = dx + dW/4
      dy = dy + dH/4
      dW = dW *8/4//*2/4
      dH = dH *8/4//*2/4

      break
    case 3:
      dW = dW //*2/4
      dH = dH //*2/4
      dx = dx - dW*6/4
      dy = dy - dH
      isometricCtx.restore();
      if(false){

        const angle = (13 * Math.PI) / 180
        isometricCtx.translate(dx, dy);          // 1️⃣ movemos el ancla al (0,0)
        isometricCtx.rotate(angle);                 // 2️⃣ giramos todo
        isometricCtx.translate(-tile.width, -tile.height);    // 3️⃣ llevamos la imagen para que
        //    su ancla quede en (0,0)
        isometricCtx.drawImage(tile, 0,0,dW,dH);
      }
      
      // isometricCtx.translate(dx, dy);
      // isometricCtx.rotate(angle)
      // isometricCtx.drawImage(tile, - dW/2 , - dH/2 , dW, dH);

      break
    case 4:
      dW = dW *3/4
      dH = dH *3/4
      dx = dx + dW/4
      dy = dy + dH/4
      break
  }
  isometricCtx.drawImage(tile, dx , dy , dW, dH);
  isometricCtx.restore();
}


/**
 * Dado el tamaño real del casco (length × beam) y el rumbo,
 * devuelve cuántas losetas abarca el sprite en la pantalla:
 *   – `horz`: nº de losetas que ocupa a lo largo del eje X “isométrico”
 *   – `vert`: nº de losetas que ocupa a lo largo del eje Y “isométrico”
 *
 * Ejemplos:
 *   size = { length: 3, beam: 1 }
 *          dir  "NE" → { horz: 3, vert: 1 }
 *          dir  "SE" → { horz: 1, vert: 3 }
 *
 *   size = { length: 2, beam: 2 }
 *          dir  "NW" → { horz: 2, vert: 2 }  // cuadrado, se ve igual
 */
function footprintSpan(
  { length, width }: Size,
  dir: Direction
): { horz: number; vert: number } {

  // Para rumbos que “avanzan” hacia la derecha (NE/NW), la eslora
  // se proyecta sobre el eje X de la pantalla; la manga, sobre el Y.
  if (dir === "NE" || dir === "NW") {
    return { horz: length, vert: width };
  }

  // Para rumbos que avanzan hacia la izquierda (SE/SW) ocurre lo contrario:
  // la eslora se proyecta sobre el eje Y y la manga sobre el X.
  return { horz: width, vert: length };
}
export function drawSquare(x:number,y:number,size:number = 20){
  isometricCtx.fillStyle = "#FF0000";
  isometricCtx.fillRect (x,y, size, size)
}
export function drawCastle(){
  let size:{x:number,y:number}={
    x:6,
    y:6
  }
  let [x,y] = isoToScreen({x:0,y:0,z:groundLevel}) 
  let tile = tiles.castleSE
  drawSquare(x,y)
  const boxW = tileWidth()  *size.x;
  const boxH = tileHeight() *size.y;
  //const factor = getScaleToFit(tile.width, tile.height, boxW, boxH);
  isometricCtx.save();
  x = x-boxW/2
  y = y-boxH/2
  isometricCtx.drawImage(tile, x, y, boxW, boxH);
  isometricCtx.restore();
}