import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";


export function drawTile(
  entity:DynamicObject,
) {
  const options:universalDrawOptions ={
        position:{...entity.position},
        sprite:entity.spriteSelected||"none",
        flip:false,
        drawAtCtxBuffer:true
  }
  options.position.x+=0.5
  options.position.y+=0.5
  universalDraw(entity,options)
} 
