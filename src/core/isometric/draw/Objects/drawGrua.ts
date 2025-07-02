import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawGrua(entity:DynamicObject){
   entity.orientation ="SE"
   let options:universalDrawOptions={
      position:{...entity.position},
      sprite:"base",
      flip:false,
      reEscale:5,
   }
   
   universalDraw(entity,options)
}