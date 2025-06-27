import { DynamicObject } from "../../../core/isometric/interfaces"
const Blength = 10
const Bwidth= 5
export const carbonStaticItems:Record<string,DynamicObject>= 
    {
        "static-carbon-1":{
            floorType:"water",
            id:"static-carbon-1",
            orientation:"SE",
            size:{length:Bwidth*Blength,width:Bwidth,height:1},
            type:"boat",
            positionFromServer:{x:24.5,y:24.5,z:0},
            position:{x:24.5,y:24.5,z:0},
            info:{},
            spriteSelected:"cube"
        },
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

    }