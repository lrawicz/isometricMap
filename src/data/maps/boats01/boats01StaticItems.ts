import { MovingObject } from "../../../core/isometric/types"

export const boats01StaticItems:Record<string,MovingObject>= 
    {
        "static-wood":{
            floorType:"water",
            id:"static-wood",
            orientation:"NE",
            size:{length:3,width:1,height:1},
            type:"boat",
            position:{x:38,y:38,z:0},
            info:{},
            spriteSelected:"cube"
        }
    }