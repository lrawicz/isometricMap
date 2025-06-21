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
    let height = entity.size.height||1
    for (let z = 0; z <height; z++) {
    for (let y = 0.5 -(entity.size.width/2); y <entity.size.width/2; y++ ){
    for (let x = 0.5 -(entity.size.length/2); x <entity.size.length/2; x++ ){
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


    