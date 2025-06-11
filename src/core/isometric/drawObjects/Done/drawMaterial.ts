import { isoPosition, DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawMaterial(entity:DynamicObject){
    let options:universalDrawOptions ={
        position:{...entity.position},
        sprite:entity.spriteSelected||"non-selected",
        flip:false,
        reEscale:false
    }
    if(entity.size.length === 1 && entity.size.width ===1){
        options.sprite ="cube"
        universalDraw(entity,options)
        return true
    }
    let originalPosition:isoPosition ={
        x:entity.position.x,
        y:entity.position.y,
        z:entity.position.z
    }
    for (let x = 0; x <entity.size.length; x++) {
    for (let y = 0; y <entity.size.width; y++) {
        options.position.x =entity.position.x +x
        options.position.y =entity.position.y +y
        if (x===entity.size.length-1 && y ===entity.size.width-1) {
            options.sprite= "esquina"
            universalDraw(entity,options)
        }else if (y===entity.size.width-1 ) {
            options.sprite= "rampa"
            universalDraw(entity,{...options,flip:true})
        }else if (x===entity.size.length-1 ) {
            options.sprite= "rampa"
            universalDraw(entity,options)
        }else {
            options.sprite= "cube"
            universalDraw(entity,options)
        }
        entity.position.x = originalPosition.x
        entity.position.y = originalPosition.y
        entity.position.z = originalPosition.z
    }}
}