import { DynamicObject } from "../../../core/isometric/interfaces"
import { groundLevel } from "../../Zlevel"

export const casitaStaticItems:Record<string,DynamicObject>= {
    "casita":{
        floorType:"ground",
        id:"casita",
        orientation:"SE",
        position:{x:6.5,y:10,z:groundLevel+1},
        positionFromServer:{x:6.5,y:10,z:groundLevel+1},
        size:{length:6,width:7},
        type:"casita",
    },
}