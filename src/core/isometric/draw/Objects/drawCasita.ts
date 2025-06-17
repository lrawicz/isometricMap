import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawCasita(entity:DynamicObject){
        let options:universalDrawOptions ={
            position:{...entity.position},
            sprite:"base_00",
            flip:false,
            reEscale:true
        }
        entity.size.length = 9
        universalDraw(entity,options)
        
}