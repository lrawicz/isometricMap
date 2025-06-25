import { areaOfObject, getAreaOfObject } from "../../../tools/isometricTools";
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
        barrera.size.width = 1
        barrera.size.length = 4
        const barreraArea:areaOfObject=getAreaOfObject(barrera)
        const status:"up"|"down" = Object.values(ObjAdministrator.totalObj)
                .filter((truck:DynamicObject)=>["truck","car"].includes(truck.type))
                .filter((truck:DynamicObject)=>{

                    const truckArea:areaOfObject=getAreaOfObject(truck)   
                    return (truck.position.x >= barrera.position.x &&    //TODO
                    truck.position.x<=barrera.position.x + originalLength )
                }
                )
                .some((truck:DynamicObject)=>{
                    const truckArea:areaOfObject=getAreaOfObject(truck)   
                    return (barrera.position.y>=truckArea.minY )
                    //return (barrera.position.y>=minY && barrera.position.y<=maxY)
                        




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
                })?"up":"down"
        
        const z=0

        for (let y = barreraArea.minY; y <=barreraArea.maxY; y++ ){
        for (let x = barreraArea.minX; x <=barreraArea.maxX; x++ ){
            
            options.position = {
                x:barrera.position.x +x,
                y:barrera.position.y +y,
                z:barrera.position.z + z
            }
            if(x===barreraArea.minX){
                options.sprite ="base_00"
                universalDraw(barrera,options)
            }else{

                if(status ==="down"){
                    options.sprite ="barrrera_01"
                    universalDraw(barrera,options)
                }
            }
            
        }}

        
}