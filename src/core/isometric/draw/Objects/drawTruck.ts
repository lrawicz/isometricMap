import { areaOfObject, getAreaOfObject } from "../../../tools/isometricTools";
import {  DynamicObject } from "../../interfaces";
import { drawContainer2 } from "./drawContainers2";
import { universalDraw, universalDrawOptions } from "./universalDraw";
export function drawTruck(entity: DynamicObject) {
    let drawContainer:Omit<DynamicObject, "orientation"|"position" | "positionFromServer">|null = null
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
        drawContainer = null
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

                if((!!entity.containers && 
                    (x-entityArea.minX<=(entity.containers.length)))){
                    const ContainerIndex = (Math.abs(x-entityArea.minX-1))
                    console.log(ContainerIndex)
                    drawContainer = entity.containers[ContainerIndex]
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

                if(!!entity.containers && (y-entityArea.minY<=(entity.containers.length))){
                    const ContainerIndex = (Math.abs(y-entityArea.minY-1))
                    console.log(ContainerIndex)
                    drawContainer = entity.containers[ContainerIndex]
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
                if(!!entity.containers && 
                    (y-entityArea.minY>=entity.size.length -(entity.containers.length)-1))
                    {
                    const ContainerIndex = (Math.abs(y-entityArea.minY-entity.size.length+entity.containers.length))
                    drawContainer = entity.containers[ContainerIndex]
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
                if(!!entity.containers && (x-entityArea.minX>=entity.size.length -(entity.containers.length)-1)){
                    const ContainerIndex = (Math.abs(x-entityArea.minX-entity.size.length+entity.containers.length))
                    drawContainer = entity.containers[ContainerIndex]
                }
                break;
        }
        universalDraw(entity,options);
        if(drawContainer){
            const position = {x:entity.position.x +x,y:entity.position.y +y,z:entity.position.z + z+0.3}
            
            drawContainer2({
                ...drawContainer,
                orientation:entity.orientation,
                position,
                positionFromServer:position,
            })

        }
    }}} // for z,y,x

}