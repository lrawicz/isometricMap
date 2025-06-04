import { MovingObject } from "../../../core/isometric/types"

export const boats01StaticItems:Record<string,MovingObject>= 
    {
        "static-wood":{
            floorType:"ground",
            id:"static-wood",
            orientation:"SE",
            size:{length:3,width:3,height:1},
            type:"wood",
            position:{x:2,y:2,z:0},
            info:{},
            spriteSelected:"cube"
        }
    }