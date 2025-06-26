import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawCasita(entity:DynamicObject){
        let options:universalDrawOptions ={
            position:{x:0,y:0,z:entity.position.z},
            sprite:"base_00",
            flip:false,
            reEscale:5
        }
        universalDraw(entity,options)
}