import { areaOfObject, getAreaOfObject } from "../../../tools/isometricTools";
import { DynamicObject } from "../../interfaces";
import { universalDraw_new, universalDrawOptions } from "./universalDraw_new";

export function drawBoat(entity: DynamicObject) {
    const options:universalDrawOptions={
        position:{x:0,y:0,z:entity.position.z},
        sprite:"base",
        flip:false,
        reEscale:false,
    }

    const entityArea:areaOfObject=getAreaOfObject(entity)

    for (let z = entityArea.minZ; z <=entityArea.maxZ; z++) {
    for (let y = entityArea.minY; y <=entityArea.maxY; y++ ){
    for (let x = entityArea.minX; x <=entityArea.maxX; x++ ){
        options.position = {
            x:entity.position.x +x,
            y:entity.position.y +y,
            z:entity.position.z + z
        }
        options.sprite= entity.hasContainer? "body_6":"body_0"
        switch(entity.orientation){
            case "NW":
                if(x===entityArea.minX) options.sprite = "proa"
                if(x===entityArea.maxX) options.sprite = "popa"
                break;
            case "NE":
                if(y===entityArea.minY) options.sprite = "proa"
                if(y===entityArea.maxY) options.sprite = "popa"
                break;
            case "SW":
                if(y===entityArea.minY) options.sprite = "popa"
                if(y===entityArea.maxY) options.sprite = "proa"
                break;
            case "SE":
                if(x===entityArea.minX) options.sprite = "popa"
                if(x===entityArea.maxX) options.sprite = "proa"
                break;
        }
        universalDraw_new(entity,options)

    }}}
}