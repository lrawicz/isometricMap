import { DynamicObject } from "../../interfaces";
import { universalDraw_new, universalDrawOptions } from "./universalDraw_new";

export function drawContainer(entity:DynamicObject){
   let options:universalDrawOptions={
      position:{...entity.position},
      sprite:entity.spriteSelected||"non-selected",
      flip:false,
      reEscale:false,
   }
   universalDraw_new(entity,options)
}
