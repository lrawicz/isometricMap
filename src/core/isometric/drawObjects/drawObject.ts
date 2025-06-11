import { DynamicObject } from "../interfaces";
import { drawBoat } from "./Done/drawBoat";
import { drawCar } from "./Done/drawCar";
import { drawMaterial } from "./Done/drawMaterial";
import { drawContainer } from "./Done/drawContainer";
import { drawTile } from "./Done/drawTile";
import { drawTruck } from "./Done/drawTruck";
import { drawWood } from "./Done/drawWood";
import { getWaterLevel } from "../../../data/Zlevel";
import { drawMontacargars } from "./Done/drawMontacargas";
import { drawSelection } from "./Done/drawSelection";

export function drawObject(entity:DynamicObject){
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
            drawTruck(entity)
            break;
        case "carbon":
            drawMaterial(entity)
            break;
        case "sand":
            drawMaterial(entity)
            break;
        case "wood":
            drawWood(entity)
            break;
        case "montacargas":
            drawMontacargars(entity)
            break;
        case "barrera":
            break;
        case "casita":
            break;
        case "grua":
            break;
        case "montacarga":
            break;
        case "selection":
            drawSelection(entity)
            break;
    }
}
