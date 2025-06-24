import { truckSpriteSheetJSON } from "../../../../spritesheetJson/truck";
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

    const minZ:number= 0
    const maxZ:number= 0


    const exWidth = ["NW","SE"].includes(entity.orientation)?entity.size.width:entity.size.length
    const exLength = ["NW","SE"].includes(entity.orientation)?entity.size.length:entity.size.width
    const minY:number= (0.5 -(exWidth/2))
    const minX:number= (0.5 -(exLength/2))
    const maxY:number= (0.5 +(exWidth/2))-1
    const maxX:number= (0.5 +(exLength/2))-1

    for (let z = minZ; z <=maxZ; z++) {
    for (let y = minY; y <=maxY; y++ ){
    for (let x = minX; x <=maxX; x++ ){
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
                if(x===minX) options.sprite = "head"
                break;
            case "NE":
                if(y===minY) options.sprite = "head"
                break;
            case "SW":
                if(y===maxY) options.sprite = "head"
                break;
            case "SE":
                if(x===maxX) options.sprite = "head"
                break;
        }
        universalDraw_new(entity,options)

    }}}

}
