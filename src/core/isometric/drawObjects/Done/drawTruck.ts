import { MovingObject } from "../../types";
import { universalDraw } from "./universalDraw";

export function drawTruck_old(entity:MovingObject){
    entity.orientation ="NW"
    entity.position.x = 38
    entity.position.y = 39
    entity.spriteSelected ="head"
    universalDraw(entity)
    entity.spriteSelected ="bodyFull"
    entity.position.x = 39
    entity.position.y = 39
    universalDraw(entity)
}
export function drawTruck(entity: MovingObject) {
    entity.orientation = "NW"
    let length =entity.size.length
    length = 2
    let savePosition = JSON.parse(JSON.stringify(entity.position))
    const difPosition:Record<string,{x:number,y:number}>={
        NW:{x:-1,y:0},
        NE:{x:0,y:-1},
        SE:{x:+1,y:0},
        SW:{x:0,y:+1},
    }

    if(["SW","SE"].includes(entity.orientation)){
        //head 
        entity.spriteSelected =  "head"
        entity.position.y = savePosition.y
        entity.position.x = savePosition.x 
        universalDraw(entity)    
   

        //body 
        entity.spriteSelected = "bodyFull"
        for (let index = 0; index < length-1; index++) {
            entity.position.x = savePosition.x+ difPosition[entity.orientation].x*(index+1) 
            entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(index+1)
            universalDraw(entity)    
        }
    }

    if(["NW","NE"].includes(entity.orientation)){
        //head 
        entity.spriteSelected="head"
        entity.position.x = savePosition.x + difPosition[entity.orientation].x*(length-1)
        entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(length-1)
        universalDraw(entity)    

        //body 
        entity.spriteSelected = "bodyFull"
        for (let index = 0; index < length-1; index++) {
            entity.position.x = savePosition.x+ difPosition[entity.orientation].x*(index+1) 
            entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(index+1)
            universalDraw(entity)    
        }


    }
    entity.position = JSON.parse(JSON.stringify(savePosition))
}
