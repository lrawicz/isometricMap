import { DynamicObject } from "../../interfaces";
import { universalDraw_new,universalDrawOptions } from "./universalDraw_new";
export function drawSelection(entity: DynamicObject) {
    const options: universalDrawOptions = {
        position: { x: 0, y: 0, z: entity.position.z},
        sprite: "base",
        flip: false,
        reEscale: false,
    }
    const minY= (0.5 -(entity.size.width/2))
    const minX= (0.5 -(entity.size.length/2))
    const maxY= (0.5 +(entity.size.width/2))-1
    const maxX= (0.5 +(entity.size.length/2))-1

    const z=0
    for (let y = minY; y <=maxY; y++ ){
    for (let x = minX; x <=maxX; x++ ){
        options.position = {
            x:entity.position.x +x,
            y:entity.position.y +y,
            z:entity.position.z + z
        }
        if( x===minX){
            options.sprite = "lineaNW"
            universalDraw_new(entity, options)
        }

        if( y===minY){
            options.sprite = "lineaNE"
            universalDraw_new(entity, options)
        }

        if( y===maxY){
            options.sprite = "lineaSW"
            universalDraw_new(entity, options)
        }

        if( x===maxX){
            options.sprite = "lineaSE"
            universalDraw_new(entity, options)
        }
        if((minX+maxX)/2===x && (minY+maxY)/2===y){
            options.sprite = "INDS"
            options.position.superZ = 1
            universalDraw_new(entity, options)
        }
    }}

}
