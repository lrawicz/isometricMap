import { DynamicObject, isoPosition } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawMontacargars(entity:DynamicObject){
    const sprite:string = entity.position.superZ?
                        entity.hasContainer?"baseFrontWithContainer":"baseFront"
                        :"baseBack"
    if(entity.hasContainer ===true){
        console.log("WTR")
    }
    const options:universalDrawOptions ={
        position:entity.position,
        sprite,
        reEscale:true
    }
    entity.size = {length:1,width:2,height:1}
    universalDraw(entity,options)
}