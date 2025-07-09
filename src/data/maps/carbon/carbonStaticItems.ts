import { DynamicObject } from "../../../core/isometric/interfaces"
import { groundLevel } from "../../Zlevel"
let n = 1
export const carbonStaticItems:Record<string,DynamicObject>= 
    {
        
        "static-carbon-11":{
            floorType:"ground",
            id:"static-carbon-11",
            orientation:"SE",
            size:{length:19,width:9,height:1},
            type:"carbon",
            positionFromServer:{x:12.5,y:6.5,z:groundLevel+1},
            position:{x:12.5,y:6.5,z:groundLevel+1},
            info:{},
            spriteSelected:"cube"
        },
        "static-carbon-22":{
            floorType:"ground",
            id:"static-carbon-22",
            orientation:"SE",
            size:{length:19,width:9,height:1},
            type:"carbon",
            positionFromServer:{x:13,y:17.5,z:groundLevel+1},
            position:{x:13,y:17.5,z:groundLevel+1},
            info:{},
            spriteSelected:"cube"
        },

    
    }