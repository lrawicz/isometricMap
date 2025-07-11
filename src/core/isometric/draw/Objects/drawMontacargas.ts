import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawMontacargars(entity:DynamicObject){
                        entity.containers?"baseFrontWithContainer":"baseFront"
    const sprite:string = (entity.position.subZ||0)>=1?
                        :"baseBack"
    const options:universalDrawOptions ={
        position:entity.position,
        sprite,
        reEscale:2
    }

    universalDraw(entity,options)
    
}