import { isoPosition, MovingObject } from "../../types";
import { universalDraw } from "./universalDraw";

export function drawWood(entity:MovingObject){
    let originalPosition:isoPosition = {
        x:entity.position.x,
        y:entity.position.y,
        z:entity.position.z
    }
    entity.spriteSelected="cube"
    let height = entity.size.height||1
    for (let z = 0; z <height; z++) {
    for (let y = 0; y <entity.size.width; y++) {
        for (let x = 0; x <entity.size.length; x++) {
        entity.position.x +=x
        entity.position.y +=y
        entity.position.z +=z
        universalDraw(entity)
        entity.position.x = originalPosition.x
        entity.position.y = originalPosition.y
        entity.position.z = originalPosition.z
    }
    }
    }

}