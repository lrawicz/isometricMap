import { Frame } from "../../../../spritesheetJson/interface";
import { isometricCtx } from "../../../canvas";
import { isometricToScreen, TILE_HEIGHT_HALF, TILE_WIDTH_HALF } from "../../../tools/isometricTools"; // Importar constantes de tile
import { getScaleToFit } from "../../../tools/math";
import { isoPosition, MovingObject, Orientation } from "../../types";
import { scale } from "../../camera"; // Importar scale de la cámara
import { ObjAdministrator } from "../../singletons/objectAdministrator";
import { universalDraw } from "./universalDraw";

export function drawBoat(entity: MovingObject) {
    let length =entity.size.length
    let savePosition:isoPosition = {
        x:entity.position.x,
        y:entity.position.y,
        z:entity.position.z
    }
    const difPosition:Record<string,{x:number,y:number}>={
        NW:{x:-1,y:0},
        NE:{x:0,y:-1},
        SE:{x:+1,y:0},
        SW:{x:0,y:+1},
    }

    if(["SW","SE"].includes(entity.orientation)){
        //proa 
        entity.spriteSelected =  "popa"
        entity.position.y = savePosition.y
        entity.position.x = savePosition.x 
        universalDraw(entity)    
   

        //body 
        entity.spriteSelected = "body"
        for (let index = 0; index < length-2; index++) {
            entity.position.x = savePosition.x+ difPosition[entity.orientation].x*(index+1) 
            entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(index+1)
            universalDraw(entity)    
        }
        //popa
        entity.spriteSelected="proa"
        entity.position.x = savePosition.x + difPosition[entity.orientation].x*(length-1)
        entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(length-1)
        universalDraw(entity) 

    }

    if(["NW","NE"].includes(entity.orientation)){
        //proa 
        entity.spriteSelected="proa"
        entity.position.x = savePosition.x + difPosition[entity.orientation].x*(length-1)
        entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(length-1)
        universalDraw(entity)    

        //body 
        entity.spriteSelected = "body"
        for (let index = 0; index < length-2; index++) {
            entity.position.x = savePosition.x+ difPosition[entity.orientation].x*(index+1) 
            entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(index+1)
            universalDraw(entity)    
        }
        //popa
        entity.spriteSelected =  "popa"
        entity.position.y = savePosition.y
        entity.position.x = savePosition.x 
        universalDraw(entity)    

    }
    entity.position.x = savePosition.x
    entity.position.y = savePosition.y
    entity.position.z = savePosition.z
}