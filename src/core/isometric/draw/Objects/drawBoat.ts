import { areaOfObject, getAreaOfObject } from "../../../tools/isometricTools";
import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawBoat(entity: DynamicObject) {
    const options:universalDrawOptions={
        position:{x:0,y:0,z:entity.position.z},
        sprite:"base",
        flip:false,
        reEscale:entity.size.width,
        testing:true
    }
    const entityArea:areaOfObject=getAreaOfObject({...entity,
        size:{ length:Math.floor(entity.size.length/entity.size.width), width:1 }
    })

    for (let z = entityArea.minZ; z <=entityArea.maxZ; z++) {
    for (let y = entityArea.minY; y <=entityArea.maxY; y++ ){
    for (let x = entityArea.minX; x <=entityArea.maxX; x++ ){
        if(["SW","NE"].includes(entity.orientation)){
            options.position = {
                x:entity.position.x +x,
                y:entity.position.y +y*(options.reEscale||1),
                z:entity.position.z + z
            }
        }else{
            options.position = {
                x:entity.position.x +x*(options.reEscale||1),
                y:entity.position.y +y,
                z:entity.position.z + z
            }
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
        universalDraw(entity,options)
    }}}
}