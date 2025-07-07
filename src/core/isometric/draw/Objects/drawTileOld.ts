import { mapBufferCtx } from "../../../canvas"; // Cambiado a mapBufferCtx
import { isometricToScreen } from "../../../tools/isometricTools";
import { getScaleToFit } from "../../../tools/isometricTools";
import { ObjAdministrator } from "../../singletons/objectAdministrator";
import { DynamicObject } from "../../interfaces";
import { camera } from "../../singletons/camera";
const tileRealSize=():number=>{return 128 * camera.getActualValue().scale}

export function drawTileOld(
  entity:DynamicObject,
) {
  const spriteSheetJSON = ObjAdministrator.spriteSheetJSON[entity.type]
  let [dx, dy] = isometricToScreen(entity.position); // <- usa proyección real
  if(!spriteSheetJSON.img){
    console.log(`el sprite de la entidad ${entity.id} no fue cargada con exito`)
    return false
  }
  if(!entity.spriteSelected){
    console.log(`sprite not selected for entity ${entity.id}`)
    return false
  }

  
  let spriteInfo = spriteSheetJSON.sprites[entity.spriteSelected].SE[0]
  const ox = spriteInfo.startX
  const oy = spriteInfo.startY
  const oW = spriteInfo.width
  const oH = spriteInfo.height
   
  const tile: HTMLImageElement =spriteSheetJSON.img

  // En isometría real, todos los ejes tienen la misma escala, pero proyectados a 30°
  const boxW = tileRealSize() * Math.sqrt(3); // usamos una constante de unidad real
  const boxH =  tileRealSize() * Math.sqrt(3);

  const factor = getScaleToFit(oW, oH, boxW, boxH);
  
  mapBufferCtx.drawImage(tile, 
    ox, oy, oW, oH,
    dx, dy, oW * factor, oH * factor);
}
