import { isoPosition, MovingObject } from "../../types";
import { universalDraw } from "./universalDraw";

export function drawTruck(entity: MovingObject) {
    let length =entity.size.length
    // entity.orientation = "SW"
    // length = 3
     let savePosition:isoPosition ={
        x:entity.position.x,
        y:entity.position.y,
        z:entity.position.z
     }
    const difPosition:Record<string,{x:number,y:number}>={
        NW:{x:-1,y:0},
        NE:{x:0,y:-1},
        SE:{x:+1,y:0},
        SW:{x:0,y:+1},
    }

    if(["SW","SE"].includes(entity.orientation)){
        //body 
        entity.spriteSelected = "bodyFull"
        for (let index = 1; index < length; index++) {
            entity.position.x = savePosition.x+ difPosition[entity.orientation].x*(index-1) 
            entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(index-1)
            universalDraw(entity)    
        }
         //head 
         entity.spriteSelected =  "head"
         entity.position.y = savePosition.y + difPosition[entity.orientation].y*(length-1)
         entity.position.x = savePosition.x  + difPosition[entity.orientation].x*(length-1)
         universalDraw(entity)    

    }

    if(["NW","NE"].includes(entity.orientation)){
        //head 
        entity.spriteSelected="head"
        entity.position.x = savePosition.x + difPosition[entity.orientation].x*(length-1)
        entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(length-1)
        universalDraw(entity)    

        //body 
        entity.spriteSelected = "bodyFull"
        for (let index = length-1; index > 0; index--) {
            entity.position.x = savePosition.x+ difPosition[entity.orientation].x*(index-1) 
            entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(index-1)
            universalDraw(entity)    
        }


    }
    entity.position.x = savePosition.x
    entity.position.y = savePosition.y
    entity.position.z = savePosition.z
}
