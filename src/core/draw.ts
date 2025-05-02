import { getScaleToFit, isoToScreen } from "../tools/math";
import { scale } from "./camera";
import { ctx } from "./canvas";
import { Direction, TILE_HEIGHT, TILE_WIDTH } from "./types";

export function drawSprite1x1(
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
    const boxW = TILE_WIDTH  * scale;
    const boxH = TILE_HEIGHT * scale;
  
    // Escalamos la imagen para que encaje en la caja manteniendo proporción
    const factor = getScaleToFit(tile.width, tile.height, boxW, boxH);
    const dW = tile.width  * factor;
    const dH = tile.height * factor;
  
    // Posición destino (bottom‑center anclado al suelo)
    const dx = sx - dW / 2;
    const dy = sy - dH;
  
    ctx.save();
  
    if (flip) {
      // Invertimos el eje X alrededor del centro de la loseta
      ctx.translate(dx + dW / 2, 0); // trasladamos al centro
      ctx.scale(-1, 1);              // espejado
      ctx.translate(- (dx + dW / 2), 0); // volvemos
  
      ctx.drawImage(tile, dx, dy, dW, dH);
    } else {
      ctx.drawImage(tile, dx, dy, dW, dH);
    }
  
    ctx.restore();
  }
export function drawSprite1x1_2(
    position:{x:number,y:number,z:number},
    direction:Direction,
    tileNW:HTMLImageElement,
    tileSE:HTMLImageElement
  ) {
    //position
    //direction
    //tile
    
    const [sx, sy] = isoToScreen({...position});
    const flip = ["NE","SW"].includes(direction)
    const tile:HTMLImageElement = ["NE","NW"].includes(direction)?tileNW:tileSE
  
    // Rectángulo “caja” 2:1 de UNA loseta (ya con escala global)
    const boxH = TILE_HEIGHT  * scale;
    const boxW = TILE_WIDTH * scale;
  
    // Factor de escalado manteniendo proporción del PNG
    
    const factor = getScaleToFit(tile.width, tile.height, boxW, boxH);
  
    let dW = TILE_WIDTH * factor;
    let dH = TILE_HEIGHT * factor;
  
    // dW = tile.width * scale //* factor ;
    //  dH = tileSize.height *2 * scale //* factor;
    // Coordenadas destino (bottom-center anclado al suelo)
    const dx = sx - dW / 2;
    const dy = sy - dH;
  
    ctx.save();
    ctx.drawImage(tile, sx, sy, dW, dH);
  
    // if (flip) {
    //   ctx.scale(-1, 1);
    //   // Como el sistema de coordenadas está invertido en X, reflejamos el dx horizontalmente
    //   ctx.drawImage(tile, -dx - dW, dy, dW, dH);
    // } else {
    //   ctx.drawImage(tile, sx, sy, dW, dH);
    // }
    ctx.restore();
  
  
    //ctx.drawImage(tile, dx, dy, dW, dH);
  
  }