import { DynamicObject } from "../interfaces";
import { drawBoat } from "./Done/drawBoat";
import { drawCar } from "./Done/drawCar";
import { drawMaterial } from "./Done/drawMaterial";
import { drawContainer } from "./Done/drawContainer";
import { drawTile } from "./Done/drawTile";
import { drawTruck } from "./Done/drawTruck";
import { drawWood } from "./Done/drawWood";
import { drawSelection } from "./Done/drawSelection";
import { globalConfig } from "../../../globalConfig";
import { drawMontacargars } from "./Done/drawMontacargas";
import { drawGrua } from "./Done/drawGrua";
import { drawBarrera } from "./Done/drawBarrera";
import { drawCasita } from "./Done/drawCasita";

export function drawObject(entity:DynamicObject){
    // const diffX = Math.abs(entity.position.x-entity.positionFromServer.x)/ (globalConfig.FPS*1/2)
    // const diffY = Math.abs(entity.position.y-entity.positionFromServer.y)/ (globalConfig.FPS*1/2)
    // entity.position.x += entity.position.x>= entity.positionFromServer.x?-diffX :diffX 
    // entity.position.y += (entity.position.y>= entity.positionFromServer.y)?-diffY :diffY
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
        case "casita":
            drawCasita(entity)
            break;
        case "grua":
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
