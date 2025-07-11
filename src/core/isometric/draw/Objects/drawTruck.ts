import { areaOfObject, getAreaOfObject } from "../../../tools/isometricTools";
import {  DynamicObject } from "../../interfaces";
import { ObjAdministrator } from "../../singletons/objectAdministrator";
import { drawContainer2 } from "./drawContainers2";
import { universalDraw, universalDrawOptions } from "./universalDraw";
export function drawTruck(entity: DynamicObject) {
    let drawContainerID:string|null = null
    const options:universalDrawOptions={
        position:{x:0,y:0,z:entity.position.z},
        sprite:"base",
        flip:false,
    }

    const entityArea:areaOfObject=getAreaOfObject(entity)
    for (let z = entityArea.minZ; z <=entityArea.maxZ; z++) {
    for (let y = entityArea.minY; y <=entityArea.maxY; y++) {
    for (let x = entityArea.minX; x <=entityArea.maxX; x++) {
        options.position = {
            x:entity.position.x +x,
            y:entity.position.y +y,
            z:entity.position.z + z
        }
        options.sprite = "bodyEmpty"
        drawContainerID = null
        switch(entity.orientation){
            case "NW":
                if(x===entityArea.minX){
                    options.sprite = "head"
                    universalDraw(entity,options);
                    continue
                }
                if(x-entityArea.minX<=(entity.hasWood||0)){
                    options.sprite ="bodyWood"
                    universalDraw(entity,options);
                    continue
                }
                break;
            case "NE":
                if(y===entityArea.minY){
                    options.sprite = "head"
                    universalDraw(entity,options);
                    continue
                }
                if(y-entityArea.minY<=(entity.hasWood||0)){
                    options.sprite ="bodyWood"
                    universalDraw(entity,options);
                    continue
                }
                break;
            case "SW":
                if(y===entityArea.maxY){
                    options.sprite = "head"
                    universalDraw(entity,options);
                    continue
                }
                if(y-entityArea.minY+1>=entity.size.length -(entity.hasWood||0)){
                    options.sprite ="bodyWood"
                    universalDraw(entity,options);
                    continue
                }
                break;
            case "SE":
                if(x===entityArea.maxX){
                    options.sprite = "head"
                    universalDraw(entity,options);
                    continue
                }
                if(x-entityArea.minX+1>=entity.size.length -(entity.hasWood||0)){
                    options.sprite ="bodyWood"
                    universalDraw(entity,options);
                    continue
                }
                break;
        }
        universalDraw(entity,options);
        
        //draw containers
        entity.childList?.map((childID:string)=>{
            if(ObjAdministrator.getAllMovingObjects()[childID].type ==="container")
                drawContainer2(ObjAdministrator.getAllMovingObjects()[childID])
        })
    }}} 

}