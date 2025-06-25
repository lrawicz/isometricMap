import { truckSpriteSheetJSON } from "../../../../spritesheetJson/truck";
import { areaOfObject, getAreaOfObject } from "../../../tools/isometricTools";
import { isoPosition, DynamicObject } from "../../interfaces";
import { universalDraw_new, universalDrawOptions } from "./universalDraw_new";
//import { universalDraw as universalDraw2, universalDrawOptions } from "./universalDraw";
export function drawTruck(entity: DynamicObject) {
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
        options.sprite = "bodyEmpty"
        if(entity.hasContainer) options.sprite = "bodyContainer"
        if(entity.hasWood) options.sprite = "bodyWood"
        
        switch(entity.orientation){
            case "NW":
                if(x===entityArea.minX) options.sprite = "head"
                break;
            case "NE":
                if(y===entityArea.minY) options.sprite = "head"
                break;
            case "SW":
                if(y===entityArea.maxY) options.sprite = "head"
                break;
            case "SE":
                if(x===entityArea.maxX) options.sprite = "head"
                break;
        }
        universalDraw_new(entity,options)

    }}}

}
