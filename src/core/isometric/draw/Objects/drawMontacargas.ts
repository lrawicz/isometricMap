import { DynamicObject } from "../../interfaces";
import { ObjAdministrator } from "../../singletons/objectAdministrator";
import { drawContainer } from "./drawContainers";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawMontacargars(entity:DynamicObject){
    const sprite:string = (entity.position.subZ||0)>=1?"baseFront":"baseBack"
    const options:universalDrawOptions ={
        position:entity.position,
        sprite,
        reEscale:2
    }
    if(entity.childList!==undefined){
        entity.childList.map((childId:string)=>{
            drawContainer(ObjAdministrator.getAllMovingObjects()[childId])
        })
    }
    universalDraw(entity,options)
}