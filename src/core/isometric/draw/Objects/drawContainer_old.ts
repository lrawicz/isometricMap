import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawContainer_old(entity:DynamicObject){
   let options:universalDrawOptions={
      position:{...entity.position},
      sprite:entity.spriteSelected||"non-selected",
      flip:false,
      reEscale:1,
   }
   universalDraw(entity,options)
}
