import { MovObjAdministrator } from "../MovingObjectAdministrator";
import { MovingObject } from "../types";
import { drawBoat } from "./Done/drawBoat";
import { drawCar } from "./Done/drawCar";
import { drawTile } from "./Done/drawTile";

export function drawObject(entity:MovingObject){
    if(entity.floorType!==null){
        entity.position.x = 39
        entity.position.y = 39
        //console.log( MovObjAdministrator.objectJSONData["car"])
        entity.type = "boat"
        entity.orientation ="NW"
        entity.spriteJSON = MovObjAdministrator.objectJSONData[entity.type]
    }
    switch(entity.type){
        case "tile":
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