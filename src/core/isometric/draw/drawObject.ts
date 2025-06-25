import { DynamicObject } from "../interfaces";
import { drawBarrera } from "./Objects/drawBarrera";
import { drawBoat } from "./Objects/drawBoat";
import { drawCar } from "./Objects/drawCar";
import { drawCasita } from "./Objects/drawCasita";
import { drawContainer } from "./Objects/drawContainer";
import { drawGrua } from "./Objects/drawGrua";
import { drawMaterial } from "./Objects/drawMaterial";
import { drawMontacargars } from "./Objects/drawMontacargas";
import { drawSelection } from "./Objects/drawSelection";
import { drawTruck } from "./Objects/drawTruck";
import { drawWood } from "./Objects/drawWood";
import { drawTile } from "./Objects/drawTile";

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
        case "montacargas": // TODO
            drawMontacargars(entity)
            break;
        case "casita": // TODO
            drawCasita(entity)
            break;
        case "grua": // TODO
            drawGrua(entity)
            break;
        case "selection":
            drawSelection(entity)
            break;
        case "barrera":
            drawBarrera(entity)
            break;
    }
}
