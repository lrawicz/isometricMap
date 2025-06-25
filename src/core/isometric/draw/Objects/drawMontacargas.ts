import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawMontacargars(entity:DynamicObject){
    const sprite:string = (entity.position.superZ||0)>=1?
                        entity.hasContainer?"baseFrontWithContainer":"baseFront"
                        :"baseBack"
    const options:universalDrawOptions ={
        position:entity.position,
        sprite,
        reEscale:true
    }

    universalDraw(entity,options)
    
}