import { DynamicObject } from "../../interfaces";
import { universalDraw_old, universalDrawOptions } from "./universalDraw_old";

export function drawCasita(entity:DynamicObject){
        let options:universalDrawOptions ={
            position:{...entity.position},
            sprite:"base_00",
            flip:false,
            reEscale:true
        }
        entity.size.length = 9
        universalDraw_old(entity,options)
        
}