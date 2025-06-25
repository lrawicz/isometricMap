import { DynamicObject } from "../../interfaces";
import { universalDraw_old, universalDrawOptions } from "./universalDraw_old";

export function drawGrua(entity:DynamicObject){
    entity.orientation ="SE"
   let options:universalDrawOptions={
      position:{...entity.position},
      sprite:"base",
      flip:false,
      reEscale:true,
   }

   universalDraw_old(entity,options)
}