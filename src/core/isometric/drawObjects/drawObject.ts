import { MovingObject } from "../types";
import { drawCar } from "./Done/drawCar";
import { drawTile } from "./Done/drawTile";

export function drawObject(entity:MovingObject){
    switch(entity.type){
        case "tile":
            drawTile(entity)
            break;
            case "boat":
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