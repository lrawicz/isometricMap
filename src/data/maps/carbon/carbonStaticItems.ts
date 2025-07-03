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
            positionFromServer:{x:12.5,y:6.5,z:0},
            position:{x:12.5,y:6.5,z:0},
            info:{},
            spriteSelected:"cube"
        },
        // "static-carbon-21":{
        //     floorType:"ground",
        //     id:"static-carbon-21",
        //     orientation:"SE",
        //     size:{length:19,width:8,height:1},
        //     type:"carbon",
        //     position:{x:2,y:14,z:0},
        //     info:{},
        //     spriteSelected:"cube"
        // },
        "static-carbon-22":{
            floorType:"ground",
            id:"static-carbon-22",
            orientation:"SE",
            size:{length:19,width:9,height:1},
            type:"carbon",
            positionFromServer:{x:13,y:17.5,z:0},
            position:{x:13,y:17.5,z:0},
            info:{},
            spriteSelected:"cube"
        },
        // "static-carbon-31":{
        //     floorType:"ground",
        //     id:"static-carbon-31",
        //     orientation:"SE",
        //     size:{length:23,width:2,height:1},
        //     type:"carbon",
        //     position:{x:10,y:11,z:0},
        //     info:{},
        //     spriteSelected:"cube"
        // }
        "container01":{
            floorType:"ground",
            type:"container",
            size:{width:1/3,length:1,height:0.5},
            id:"container01",
            position:{
                x:0.5,
                y:0+(n-1)/3+1/(3*2),
                z:groundLevel+1
            },
            positionFromServer:{
                x:0.5,
                y:0+(n-1)/3+1/(3*2),
                z:groundLevel+1
            },
            orientation:"SE",
            color:`#e40e07`,
            info:{x:15,y:10,z:0},
    
        },
        "container02":{
            floorType:"ground",
            type:"container",
            size:{width:1/3,length:1,height:0.5},
            id:"container02",
            position:{
                x:0.5,
                y:1+(n+1-1)/3+1/(3*2),
                z:groundLevel+1},
            positionFromServer:{
                x:0.5,
                y:1+(n+1-1)/3+1/(3*2),
                z:groundLevel+1
            },
            orientation:"SE",
            color:`#1313d5`,
            info:{x:0.5,
                y:1+(n+1-1)/3+1/(3*2),
                z:groundLevel+1},
        },
        "container03":{
            floorType:"ground",
            type:"container",
            size:{width:1/3,length:1,height:0.5},
            id:"container03",
            position:{
                x:0.5,
                y:2+(n+2-1)/3+1/(3*2),
                z:groundLevel+1},
            positionFromServer:{
                x:0.5,
                y:2+(n+2-1)/3+1/(3*2),
                z:groundLevel+1
            },
            orientation:"SE",
            color:`#e40793`,
            info:{x:15,y:10,z:0},
        }
    
    
    }