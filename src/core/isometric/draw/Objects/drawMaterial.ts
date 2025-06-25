import { areaOfObject, getAreaOfObject } from "../../../tools/isometricTools";
import { isoPosition, DynamicObject } from "../../interfaces";
import { universalDraw,universalDrawOptions } from "./universalDraw";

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
    const entityArea:areaOfObject=getAreaOfObject(entity)

    for (let y = entityArea.minY; y <=entityArea.maxY; y++ ){
    for (let x = entityArea.minX; x <=entityArea.maxX; x++ ){
        options.position.x =entity.position.x +x
        options.position.y =entity.position.y +y
        if(x===entityArea.maxX && y===entityArea.maxY){
            options.sprite= "esquina"
            universalDraw(entity,options)
            continue
        }
    
        if(x===entityArea.maxX ){
            options.sprite= "rampa"
            universalDraw(entity,{...options})
            continue
        }
        if(y===entityArea.maxY ){
            options.sprite= "rampa"
            universalDraw(entity,{...options,flip:true})
            continue
        }
        options.sprite= "cube"

        universalDraw(entity,options)
        continue
    }}
}