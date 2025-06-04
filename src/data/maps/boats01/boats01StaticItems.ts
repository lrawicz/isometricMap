import { MovingObject } from "../../../core/isometric/types"

export const boats01StaticItems:Record<string,MovingObject>= 
    {
        "static-wood":{
            floorType:"water",
            id:"static-wood",
            orientation:"SE",
            size:{length:3,width:3,height:1},
            type:"carbon",
            position:{x:36,y:36,z:0},
            info:{},
            spriteSelected:"cube"
        }
    }