import { isoPosition, MovingObject } from "../../types";
import { universalDraw } from "./universalDraw";

export function drawBoat(entity: MovingObject) {
    let length =entity.size.length
    let savePosition:isoPosition = {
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
        //proa 
        entity.spriteSelected =  "popa"
        entity.position.y = savePosition.y
        entity.position.x = savePosition.x 
        universalDraw(entity)    
   

        //body 
        entity.spriteSelected = entity.hasContainer === true? "bodyFull":"bodyEmpty"
        for (let index = 0; index < length-2; index++) {
            entity.position.x = savePosition.x+ difPosition[entity.orientation].x*(index+1) 
            entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(index+1)
            universalDraw(entity)    
        }
        //popa
        entity.spriteSelected="proa"
        entity.position.x = savePosition.x + difPosition[entity.orientation].x*(length-1)
        entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(length-1)
        universalDraw(entity) 

    }

    if(["NW","NE"].includes(entity.orientation)){


         //proa 
        entity.spriteSelected="proa"
        entity.position.x = savePosition.x
        entity.position.y = savePosition.y
        universalDraw(entity)    

        //body 
        entity.spriteSelected = entity.hasContainer === true? "bodyFull":"bodyEmpty"

        let tmp = entity.orientation.includes("E")? "SW":"SE"
        for (let index = 1; index <length-1; index++) {
            entity.position.x = savePosition.x+ difPosition[tmp].x*(index) 
            entity.position.y = savePosition.y+ difPosition[tmp].y*(index)
            universalDraw(entity)    
        }
        //popa
         entity.spriteSelected =  "popa"
         entity.position.x = savePosition.x + difPosition[tmp].x*(length-1) 
         entity.position.y = savePosition.y + difPosition[tmp].y*(length-1)
         universalDraw(entity)    

    }
    entity.position.x = savePosition.x
    entity.position.y = savePosition.y
    entity.position.z = savePosition.z
}