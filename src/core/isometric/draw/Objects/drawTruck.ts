import { areaOfObject, getAreaOfObject } from "../../../tools/isometricTools";
import {  DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";
//import { universalDraw as universalDraw2, universalDrawOptions } from "./universalDraw";
export function drawTruck(entity: DynamicObject) {
    const options:universalDrawOptions={
        position:{x:0,y:0,z:entity.position.z},
        sprite:"base",
        flip:false,
    }

    const entityArea:areaOfObject=getAreaOfObject(entity)
    if(entity.id==="truck_01"){
        console.log(entityArea)
    }
    for (let z = entityArea.minZ; z <=entityArea.maxZ; z++) {
    for (let y = entityArea.minY; y <=entityArea.maxY; y++ ){
    for (let x = entityArea.minX; x <=entityArea.maxX; x++ ){
        options.position = {
            x:entity.position.x +x,
            y:entity.position.y +y,
            z:entity.position.z + z
        }
        switch(entity.orientation){
            case "NW":
                options.sprite =(x===entityArea.minX)?"head":
                                (x-entityArea.minX<=(entity.hasContainer||0))?"bodyContainer":
                                (x-entityArea.minX<=(entity.hasWood||0))? "bodyWood":
                                "bodyEmpty"
                break;
            case "NE":
                options.sprite =(y===entityArea.minY)?"head":
                                (y-entityArea.minY<=(entity.hasContainer||0))?"bodyContainer":
                                (y-entityArea.minY<=(entity.hasWood||0))? "bodyWood":
                                "bodyEmpty"
                break;
            case "SW":
                options.sprite =(y===entityArea.maxY)?"head":
                                (y-entityArea.minY+1>=entity.size.length -(entity.hasContainer||0))?"bodyContainer":
                                (y-entityArea.minY+1>=entity.size.length -(entity.hasWood||0))? "bodyWood":
                                "bodyEmpty"

                break;
            case "SE":
                options.sprite =(x===entityArea.maxX)?"head":
                                (x-entityArea.minX+1>=entity.size.length -(entity.hasContainer||0))?"bodyContainer":
                                (x-entityArea.minX+1>=entity.size.length -(entity.hasWood||0))? "bodyWood":
                                "bodyEmpty"
                break;
        }
        universalDraw(entity,options)

    }}}

}
