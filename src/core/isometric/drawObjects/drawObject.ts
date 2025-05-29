import { getWaterLevel } from "../../../data/Zlevel";
import { ObjAdministrator } from "../objectAdministrator";
import { MovingObject } from "../types";
import { drawBoat } from "./Done/drawBoat";
import { drawCar } from "./Done/drawCar";
import { drawContainer } from "./Done/drawContainer";
import { drawTile } from "./Done/drawTile";

export function drawObject(entity:MovingObject){
    // if(entity.floorType!==null){
    //     entity.orientation = "SE"
    //     entity.spriteSelected = "short3"
    //     entity.type = "container"
    //     entity.position = {x:39,y:39,z:getWaterLevel()+1}
    // }
    switch(entity.type){
        case "floor":
            drawTile(entity)
            break;
        case "boat":
            drawBoat(entity)
            break;
        case "car":
            drawCar(entity)
            break;
        case "container":
            drawContainer(entity)
            break;
        case "truck":
            break;
        case "carbon":
            break;
        case "wood":
            break;
        case "montacarga":
            break;
        case "grua":
            break;

    }
}