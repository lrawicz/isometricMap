import { isometricToScreen } from "../../../tools/isometric_calculation";
import { isoPosition, MovingObject } from "../../types";
import { drawSquere } from "./drawSquere";
import { universalDraw } from "./universalDraw";

export function drawMaterial(entity:MovingObject){

    if(entity.size.length === 1 && entity.size.width ===1){
        entity.spriteSelected ="cube"
        universalDraw(entity)
        return true
    }
    let originalPosition:isoPosition ={
        x:entity.position.x,
        y:entity.position.y,
        z:entity.position.z
    }
    for (let x = entity.size.width-1; x >=0; x--) {
    for (let y = entity.size.length-1; y >=0; y--) {
        entity.position.x -=x
        entity.position.y -=y
        if (x===0 && y ===0 && entity.size.length>1 && entity.size.width>1) {
            entity.spriteSelected= "esquina"
            universalDraw(entity)
        }else if (y===0 && entity.size.length>1) {
            entity.spriteSelected= "rampa"
            universalDraw(entity,true)
        }else if (x===0 && entity.size.width>1 ) {
            entity.spriteSelected= "rampa"
            universalDraw(entity,false)
        }else {
            entity.spriteSelected= "cube"
            universalDraw(entity)

        }
        entity.position.x = originalPosition.x
        entity.position.y = originalPosition.y
        entity.position.z = originalPosition.z
    }}
}