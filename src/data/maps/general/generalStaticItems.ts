import { DynamicObject } from "../../../core/isometric/interfaces"
import { groundLevel } from "../../Zlevel"

export const generalStaticItems:Record<string,DynamicObject>= {
    "grua01":{
        floorType:"ground",
        type:"grua",
        size:{width:4,length:8,height:8},
        id:"grua01",
        position:{x:73.5,y:55.5,z:groundLevel+1},
        positionFromServer:{x:73.5,y:55.5,z:groundLevel+1},
        orientation:"SE",
        info:null,
    },
    "grua02":{
        floorType:"ground",
        type:"grua",
        size:{width:4,length:8,height:8},
        id:"grua02",
        position:{x:73.5,y:71.5,z:groundLevel+1},
        positionFromServer:{x:73.5,y:71.5,z:groundLevel+1},
        orientation:"SE",
        info:null,
    },
    "grua03":{
        floorType:"ground",
        type:"grua",
        size:{width:4,length:8,height:8},
        id:"grua03",
        position:{x:73.5,y:114.5,z:groundLevel+1},
        positionFromServer:{x:73.5,y:114.5,z:groundLevel+1},
        orientation:"SE",
        info:null,
    },
    "grua04":{
        floorType:"ground",
        type:"grua",
        size:{width:4,length:8,height:8},
        id:"grua04",
        position:{x:73.5,y:125.5,z:groundLevel+1},
        positionFromServer:{x:73.5,y:125.5,z:groundLevel+1},
        orientation:"SE",
        info:null,
    },
}