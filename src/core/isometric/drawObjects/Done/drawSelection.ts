import { isometricCtx } from "../../../canvas";
import { isometricToScreen } from "../../../tools/isometric_calculation";
import { getScaleToFit } from "../../../tools/math";
import { tileRealSize } from "../../tileSize";


export function drawSelection_part2(
  position: { x: number; y: number; z: number },
  tile: HTMLImageElement,
  tileSE: HTMLImageElement|null
) {
  if(tile === null ) return null
  let [dx, dy] = isometricToScreen(position); // <- usa proyección real

  // En isometría real, todos los ejes tienen la misma escala, pero proyectados a 30°
  const boxW = tileRealSize(); // usamos una constante de unidad real
  const boxH =  tileRealSize();

  let factor = getScaleToFit(tile.width, tile.height, 
                            boxW* Math.sqrt(3),
                            boxH* Math.sqrt(3)
                          );
  
  let dW = tile.width * factor 
  let dH = tile.height * factor
  isometricCtx.drawImage(tile, dx, dy, dW, dH);
}

