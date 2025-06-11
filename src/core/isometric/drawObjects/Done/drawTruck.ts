import { isoPosition, DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawTruck(entity: DynamicObject) {
    let length =entity.size.length
    // entity.orientation = "SW"
    // length = 3
    let options:universalDrawOptions={
        position:{x:0,y:0,z:entity.position.z},
        sprite:"base",
        flip:false
    }
    const difPosition:Record<string,{x:number,y:number}>={
        NW:{x:-1,y:0},
        NE:{x:0,y:-1},
        SE:{x:+1,y:0},
        SW:{x:0,y:+1},
    }

    if(["SW","SE"].includes(entity.orientation)){
        //body 
        options.sprite = entity.hasContainer === true? "bodyFull":"bodyEmpty"

        for (let index = 1; index < length; index++) {
            options.position.x = entity.position.x+ difPosition[entity.orientation].x*(index-1) 
            options.position.y = entity.position.y+ difPosition[entity.orientation].y*(index-1)
            universalDraw(entity,options)
        }
         //head 
         options.sprite =  "head"
         options.position.y = entity.position.y + difPosition[entity.orientation].y*(length-1)
         options.position.x = entity.position.x  + difPosition[entity.orientation].x*(length-1)
         universalDraw(entity,options)

    }

    if(["NW","NE"].includes(entity.orientation)){
        //head 
        options.sprite="head"
        options.position.x = entity.position.x
        options.position.y = entity.position.y
        universalDraw(entity,options)    

        //body 
        options.sprite = entity.hasContainer === true? "bodyFull":"bodyEmpty"

        let tmp = entity.orientation.includes("E")? "SW":"SE"
        for (let index = 1; index <length; index++) {
            options.position.x = entity.position.x+ difPosition[tmp].x*(index) 
            options.position.y = entity.position.y+ difPosition[tmp].y*(index)
            universalDraw(entity,options)    
        }


    }
}
