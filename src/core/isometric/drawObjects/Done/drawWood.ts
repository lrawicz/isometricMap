import { isoPosition, MovingObject } from "../../types";
import { universalDraw } from "./universalDraw";

export function drawWood(entity:MovingObject){
    let originalPosition:isoPosition = {
        x:entity.position.x,
        y:entity.position.y,
        z:entity.position.z
    }
    entity.spriteSelected="cube"
    for (let y = entity.size.length-1; y >=0; y--) {
    for (let x = entity.size.width-1; x >=0; x--) {
        entity.position.x -=x
        entity.position.y -=y
        universalDraw(entity)
        entity.position.x = originalPosition.x
        entity.position.y = originalPosition.y
        entity.position.z = originalPosition.z
    }
    }

}