import { isoPosition, DynamicObject } from "../../interfaces";
import { universalDraw_new,universalDrawOptions } from "./universalDraw_new";

export function drawMaterial(entity:DynamicObject){
    let options:universalDrawOptions ={
        position:{...entity.position},
        sprite:entity.spriteSelected||"non-selected",
        flip:false,
        reEscale:false
    }
    if(entity.size.length === 1 && entity.size.width ===1){
        options.sprite ="cube"
        universalDraw_new(entity,options)
        return true
    }
    for (let y = 0.5 -(entity.size.width/2); y <entity.size.width/2; y++ ){
    for (let x = 0.5 -(entity.size.length/2); x <entity.size.length/2; x++ ){
        options.position.x =entity.position.x +x
        options.position.y =entity.position.y +y
        if(x+1>=(entity.size.length/2) && y+1>=(entity.size.width/2)){
            options.sprite= "esquina"
            universalDraw_new(entity,options)
            continue
        }
    
        if(x+1>=(entity.size.length/2)){
            options.sprite= "rampa"
            universalDraw_new(entity,{...options})
            continue
        }
        if(y+1>=(entity.size.width/2)){
            options.sprite= "rampa"
            universalDraw_new(entity,{...options,flip:true})
            continue
        }
        options.sprite= "cube"

        universalDraw_new(entity,options)
        continue
    }}
}