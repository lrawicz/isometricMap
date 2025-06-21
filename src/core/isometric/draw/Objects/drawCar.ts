import { DynamicObject } from "../../interfaces";
import { universalDraw_new, universalDrawOptions } from "./universalDraw_new";

export function drawCar(entity: DynamicObject) {
    const options:universalDrawOptions = {
        position: entity.position,
        sprite: entity.spriteSelected||"middle",
    }
    universalDraw_new(entity,options)
}
