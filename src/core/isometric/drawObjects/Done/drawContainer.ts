import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawContainer(entity:DynamicObject){
   let options:universalDrawOptions={
      position:{...entity.position},
      sprite:entity.spriteSelected||"non-selected",
      flip:false,
      reEscale:false,
   }

   universalDraw(entity,options)
}
