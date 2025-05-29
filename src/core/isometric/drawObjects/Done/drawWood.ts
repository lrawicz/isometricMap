import { MovingObject } from "../../types";
import { universalDraw } from "./universalDraw";

export function drawWood(entity:MovingObject){
    let originalPosition = JSON.parse(JSON.stringify(entity.position))
    entity.spriteSelected="cube"
    for (let y = entity.size.length-1; y >=0; y--) {
    for (let x = entity.size.width-1; x >=0; x--) {
        entity.position.x -=x
        entity.position.y -=y
        universalDraw(entity)
        entity.position = JSON.parse(JSON.stringify(originalPosition))
    }
    }

}