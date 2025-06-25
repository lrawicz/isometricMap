import { DynamicObject, isoPosition } from "../../interfaces";
import { universalDraw_old, universalDrawOptions } from "./universalDraw_old";

export function drawMontacargars(entity:DynamicObject){
    const sprite:string = entity.position.superZ?
                        entity.hasContainer?"baseFrontWithContainer":"baseFront"
                        :"baseBack"
    const options:universalDrawOptions ={
        position:entity.position,
        sprite,
        reEscale:true
    }
    entity.size = {length:1,width:2,height:1}
    universalDraw_old(entity,options)
}