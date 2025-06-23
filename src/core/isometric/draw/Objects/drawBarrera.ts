import { DynamicObject } from "../../interfaces";
import { ObjAdministrator } from "../../singletons/objectAdministrator";
import { universalDraw, universalDrawOptions } from "./universalDraw";

export function drawBarrera(barrera:DynamicObject){
        const originalLength = 4//entity.size.length
        let options:universalDrawOptions ={
            position:{...barrera.position},
            sprite:"base_00",
            flip:false,
            reEscale:false
        }
        universalDraw(barrera,options)
        let sizeNewValue = Object.values(ObjAdministrator.totalObj)
                .filter((truck:DynamicObject)=>["truck","car"].includes(truck.type))
                .filter((truck:DynamicObject)=>
                    truck.position.x >= barrera.position.x &&    
                    truck.position.x<=barrera.position.x + originalLength 
                )
                .some((truck:DynamicObject)=>{
                    if(truck.orientation==="NE"){
                        if( barrera.position.y <= truck.position.y + truck.size.length-1 
                             && barrera.position.y+1 >= truck.position.y
                             )
                            return true
                    }
                    if(truck.orientation==="SW"){
                        if( truck.position.y+ truck.size.length-1>=barrera.position.y 
                            && truck.position.y <=barrera.position.y 
                        )
                            return true
                    }
                    return false
                })?1:originalLength
        for (let index = 0; index < sizeNewValue-1; index++) {
            options.position.x++
            options.sprite="barrrera_01"
            universalDraw(barrera,options)
        }
        
}