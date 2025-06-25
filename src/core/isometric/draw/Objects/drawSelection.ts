import { areaOfObject, getAreaOfObject } from "../../../tools/isometricTools";
import { DynamicObject } from "../../interfaces";
import { universalDraw,universalDrawOptions } from "./universalDraw";
export function drawSelection(entity: DynamicObject) {
    const options: universalDrawOptions = {
        position: { x: 0, y: 0, z: entity.position.z},
        sprite: "base",
        flip: false,
        reEscale: false,
    }
    const entityArea:areaOfObject=getAreaOfObject(entity)
    const z=0
    for (let y = entityArea.minY; y <=entityArea.maxY; y++ ){
    for (let x = entityArea.minX; x <=entityArea.maxX; x++ ){
        options.position = {
            x:entity.position.x +x,
            y:entity.position.y +y,
            z:entity.position.z + z
        }
        options.sprite = "lineaNW"
        if( entity.orientation ==="SE" && x===entityArea.minX) universalDraw(entity, options)
        if( entity.orientation ==="NW" && x===entityArea.minX) universalDraw(entity, options)
        if( entity.orientation ==="SW" && y===entityArea.minY) universalDraw(entity, options)
        if( entity.orientation ==="NE" && y===entityArea.minY) universalDraw(entity, options)

        options.sprite = "lineaNE"
        if( entity.orientation ==="SE" && y===entityArea.minY) universalDraw(entity, options)
        if( entity.orientation ==="NW" && y===entityArea.minY) universalDraw(entity, options)
        if( entity.orientation ==="SW" && x===entityArea.minX) universalDraw(entity, options)
        if( entity.orientation ==="NE" && x===entityArea.minX) universalDraw(entity, options)

        options.sprite = "lineaSW"
        if( entity.orientation ==="SE" && y===entityArea.maxY) universalDraw(entity, options)
        if( entity.orientation ==="NW" && y===entityArea.maxY) universalDraw(entity, options)
        if( entity.orientation ==="SW" && x===entityArea.maxX) universalDraw(entity, options)
        if( entity.orientation ==="NE" && x===entityArea.maxX) universalDraw(entity, options)
    
        options.sprite = "lineaSE"
        if( entity.orientation ==="SE" && x===entityArea.maxX) universalDraw(entity, options)
        if( entity.orientation ==="NW" && x===entityArea.maxX) universalDraw(entity, options)
        if( entity.orientation ==="SW" && y===entityArea.maxY) universalDraw(entity, options)
        if( entity.orientation ==="NE" && y===entityArea.maxY) universalDraw(entity, options)

        // TODO: FIX INDS
    }}
    options.sprite = "arrow"
    options.position.y = entity.position.y+(entityArea.minY+entityArea.maxY)/2
    options.position.x = entity.position.x +(entityArea.minX+entityArea.maxX)/2
    options.position.superZ = 1
    universalDraw(entity, options)

}
