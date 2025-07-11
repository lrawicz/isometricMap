import { DynamicObject } from "../interfaces";
import { drawBarrera } from "./Objects/drawBarrera";
import { drawBoat } from "./Objects/drawBoat";
import { drawCar } from "./Objects/drawCar";
import { drawCasita } from "./Objects/drawCasita";
import { drawContainer_old } from "./Objects/drawContainer_old";
import { drawGrua } from "./Objects/drawGrua";
import { drawMaterial } from "./Objects/drawMaterial";
import { drawMontacargars } from "./Objects/drawMontacargas";
import { drawTruck } from "./Objects/drawTruck";
import { drawWood } from "./Objects/drawWood";
import { drawTileOld } from "./Objects/drawTileOld";
import { drawTile } from "./Objects/drawTile";
import { drawContainer } from "./Objects/drawContainers";

export function drawObject(entity:DynamicObject){
    if(entity.hasParent) return null;
    switch(entity.type){
        case "floor":
            drawTile(entity)
            //drawTileOld(entity)
            break;
        case "boat":
            drawBoat(entity)
            break;
        case "car":
            drawCar(entity)
            break;
        case "container":
            if (entity.color) {
                drawContainer(entity)
            }else{
                drawContainer_old(entity)
            }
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
        case "barrera":
            drawBarrera(entity)
            break;
    }
}
