import { MovObjAdministrator } from "../../../core/isometric/MovingObjectAdministrator"
import { MovingObject } from "../../../core/isometric/types"

export const boats01StaticItems:MovingObject[]= [
    {
        floorType:"ground",
        id:"asd",
        orientation:"SW",
        spriteJSON:MovObjAdministrator.objectJSONData["boat"],
        position:{x:0,y:0,z:0},
        info:{},
        spriteSelected:"base"
    }
]