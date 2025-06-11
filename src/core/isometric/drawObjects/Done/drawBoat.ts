import { DynamicObject } from "../../interfaces";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawBoat(entity: DynamicObject) {
    let length =entity.size.length
    const options:universalDrawOptions={
        position:{x:0,y:0,z:entity.position.z},
        sprite:"base",
        flip:false,
        reEscale:false,
    }

    const difPosition:Record<string,{x:number,y:number}>={
        NW:{x:-1,y:0},
        NE:{x:0,y:-1},
        SE:{x:+1,y:0},
        SW:{x:0,y:+1},
    }

    if(["SW","SE"].includes(entity.orientation)){
        //popa
        options.sprite = "popa"
        options.position.x = entity.position.x
        options.position.y = entity.position.y 
        universalDraw(entity,options)
   

        //body 
        options.sprite = entity.hasContainer === true? "bodyFull":"bodyEmpty"
        for (let index = 0; index < length-2; index++) {
            options.position.x = entity.position.x+ difPosition[entity.orientation].x*(index+1) 
            options.position.y = entity.position.y+ difPosition[entity.orientation].y*(index+1)
            universalDraw(entity,options)
        }
        //proa
        options.sprite="proa"
        options.position.x = entity.position.x + difPosition[entity.orientation].x*(length-1)
        options.position.y = entity.position.y+ difPosition[entity.orientation].y*(length-1)
        universalDraw(entity,options) 

    }

    if(["NW","NE"].includes(entity.orientation)){


         //proa 
         options.sprite="proa"
        options.position.x = entity.position.x
        options.position.y = entity.position.y
        universalDraw(entity,options)

        //body 
        options.sprite= entity.hasContainer === true? "bodyFull":"bodyEmpty"
        let tmp = entity.orientation.includes("E")? "SW":"SE"
        for (let index = 1; index <length-1; index++) {
            options.position.x = entity.position.x+ difPosition[tmp].x*(index) 
            options.position.y = entity.position.y+ difPosition[tmp].y*(index)
            universalDraw(entity,options)
        }
        //popa
         options.sprite =  "popa"
         options.position.x = entity.position.x + difPosition[tmp].x*(length-1) 
         options.position.y = entity.position.y + difPosition[tmp].y*(length-1)
         universalDraw(entity,options)

    }
}