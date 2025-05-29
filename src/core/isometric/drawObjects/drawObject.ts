import { ObjAdministrator } from "../objectAdministrator";
import { MovingObject } from "../types";
import { drawBoat } from "./Done/drawBoat";
import { drawCar } from "./Done/drawCar";
import { drawTile } from "./Done/drawTile";

export function drawObject(entity:MovingObject){
    if(entity.floorType!==null){
        //console.log( MovObjAdministrator.objectJSONData["car"])
        entity.type = "boat"
    }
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
        case "montacarga":
            break;
        case "grua":
            break;
        case "carbon":
            break;
        case "container":
            break;
        case "truck":
            break;
        case "wood":
            break;

    }
}