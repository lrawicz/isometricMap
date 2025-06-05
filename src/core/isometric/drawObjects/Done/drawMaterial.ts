import { isometricToScreen } from "../../../tools/isometricTools";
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
    for (let x = 0; x <entity.size.length; x++) {
    for (let y = 0; y <entity.size.width; y++) {
        entity.position.x +=x
        entity.position.y +=y
        if (x===entity.size.length-1 && y ===entity.size.width-1) {
            entity.spriteSelected= "esquina"
            universalDraw(entity)
        }else if (y===entity.size.width-1 ) {
            entity.spriteSelected= "rampa"
            universalDraw(entity,true)
        }else if (x===entity.size.length-1 ) {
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