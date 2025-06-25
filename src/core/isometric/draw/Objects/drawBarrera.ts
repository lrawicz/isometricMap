import { areaOfObject, getAreaOfObject, getAreaOfObject_inMap } from "../../../tools/isometricTools";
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
        const barreraArea:areaOfObject=getAreaOfObject(barrera)
        const barreraAreaInMap:areaOfObject=getAreaOfObject_inMap(barrera)
        const camionesEnBarrera:DynamicObject[] = Object.values(ObjAdministrator.totalObj)
                //filtrado de tipo
                .filter((truck:DynamicObject)=>["truck","car"].includes(truck.type))
                .filter((truck:DynamicObject)=>{
                    const truckAreaInMap:areaOfObject=getAreaOfObject_inMap(truck)
                    let barreraPosition = barreraAreaInMap.maxY
                    return (
                        //filtrado por eje X
                        (truckAreaInMap.minX >= barreraAreaInMap.minX+1 && truckAreaInMap.minX<=barreraAreaInMap.maxX)
                        &&
                        //filtrado por eje Y
                        (barreraPosition>=truckAreaInMap.minY-1 && barreraPosition<=truckAreaInMap.maxY))
                })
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
                if(camionesEnBarrera.length===0 ){
                    options.sprite ="barrrera_01"
                    universalDraw(barrera,options)
                }
            }
            
        }}

        
}