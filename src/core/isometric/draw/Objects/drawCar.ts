import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawCar(entity: DynamicObject) {
    const options:universalDrawOptions = {
        position: entity.position,
        sprite: entity.spriteSelected||"middle",
    }
    universalDraw(entity,options)
}
