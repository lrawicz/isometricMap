import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawBarrera(entity:DynamicObject){
        let options:universalDrawOptions ={
            position:{...entity.position},
            sprite:"base_00",
            flip:false,
            reEscale:false
        }
        universalDraw(entity,options)
        options.position.x++
        options.sprite="barrrera_01"
        universalDraw(entity,options)
        
}