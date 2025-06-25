import { DynamicObject, isoPosition } from "../../interfaces";
import { universalDraw } from "./universalDraw";
import { universalDraw_old, universalDrawOptions } from "./universalDraw_old";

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