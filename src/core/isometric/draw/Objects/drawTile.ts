import { DynamicObject } from "../../interfaces";
import { universalDraw_new, universalDrawOptions } from "./universalDraw_new";


export function drawTile(
  entity:DynamicObject,
) {
  const options:universalDrawOptions ={
        position:{...entity.position},
        sprite:entity.spriteSelected||"none",
        flip:false,
        reEscale:false,
        buffer:true
  }
  options.position.x+=0.5
  options.position.y+=0.5
  universalDraw_new(entity,options)
}
