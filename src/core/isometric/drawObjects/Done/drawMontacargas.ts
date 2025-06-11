import { groundLevel } from "../../../../data/Zlevel";
import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawMontacargars(entity:DynamicObject){
    const options:universalDrawOptions ={
        position:entity.position,
        sprite:"base",
        reEscale:true
    }
    universalDraw(entity,options)
}