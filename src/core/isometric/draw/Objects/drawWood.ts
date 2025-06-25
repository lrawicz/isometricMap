import { areaOfObject, getAreaOfObject } from "../../../tools/isometricTools";
import {  DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";
import { universalDraw_new } from "./universalDraw_new";


export function drawWood(entity:DynamicObject){
    const options:universalDrawOptions ={
        position:{...entity.position},
        sprite:"cube",
        flip:false,
        reEscale:false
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
        universalDraw_new(entity,options)

    }}}
    }
    // for (let x = 0; x <entity.size.length; x++) {
    //         for (let y = -(entity.size.width/2); y <(entity.size.width/2); y++) {
    //     options.position = {
    //         x:entity.position.x +x,
    //         y:entity.position.y +y,
    //         z:entity.position.z + z
    //     }
    //     universalDraw_new(entity,options)
    // }}}


    