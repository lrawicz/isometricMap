
import { isometricCtx } from "../../canvas";
import { isometricToScreen, 
        TILE_HEIGHT_HALF as TILE_HEIGHT_HALF_UNSCALED, 
        TILE_WIDTH_HALF as TILE_WIDTH_HALF_UNSCALED 
    } from "../../tools/isometric_calculation";
import { isoPosition, MovingObject, Orientation } from "../types"; // Importar Frame si no está ya
import { Frame } from "../../../jsonData/interface";

export function drawStaticObject(entity:MovingObject){
    // entity.position.x = 39
    // entity.position.y = 39
    // entity.redimension = {length:1,width:1}
    // entity.orientation ="NW"
    const spriteSheet = entity.spriteJSON.img;
    if(!spriteSheet ){
        console.log(`sprite no cargado con exito para el id ${entity.id}`)
        return false
    }
    const orientation:Orientation = entity.orientation;
    //console.log(entity.orientation)
    const position = entity.position; // Esta es la posición de la loseta de anclaje del objeto
    let sourceFrameConfig: Frame | undefined;
    let needsFlip = false;
    entity.spriteSelected = "base"
    if(!entity.spriteSelected) return false
    const spriteSelectedInfo = entity.spriteJSON.sprites[entity.spriteSelected]
    const isoOffset:isoPosition = {x:0,y:0,z:0}
    const redimension:isoPosition = {x:0,y:0,z:0}
    switch (orientation) {
        case "NW":
            sourceFrameConfig = spriteSelectedInfo.NW?.[0];
            break;
        case "NE":
            sourceFrameConfig = spriteSelectedInfo.NW?.[0];

            needsFlip = true;
            break;
        case "SE":
            sourceFrameConfig = spriteSelectedInfo.SE?.[0];

            break;
        case "SW":
            sourceFrameConfig = spriteSelectedInfo.SE?.[0];
            needsFlip = true;
            break;
        }
        if(sourceFrameConfig)
        sourceFrameConfig.originalSize = {length:1,width:1}
        if( sourceFrameConfig?.originalSize){
            if(orientation.includes("N"))
                isoOffset.y = sourceFrameConfig.originalSize.width-1
            if(orientation.includes("S"))
                isoOffset.y = 0
            if(orientation.includes("W"))
                isoOffset.x = sourceFrameConfig.originalSize.length-1
                //redimension
                redimension.x = sourceFrameConfig.originalSize.length||1
                redimension.y = sourceFrameConfig.originalSize.width||1
            if(orientation.match(/E/))
                isoOffset.x = 0
                //redimension
                redimension.x = sourceFrameConfig.originalSize.width||1
                redimension.y = sourceFrameConfig.originalSize.length||1
        }
        isoOffset.z = sourceFrameConfig?.originalSize?.height || 0
        const [dx,dy] = isometricToScreen({
            x: entity.position.x - isoOffset.x,
            y: entity.position.y - isoOffset.y,
            z: entity.position.z - isoOffset.z
        })

    if (!sourceFrameConfig) {
        console.warn(`No se encontró configuración de frame para objeto ${entity.id} con orientación ${orientation}`);
        return;
    }
    const sX = sourceFrameConfig.startX
    const sY = sourceFrameConfig.startY
    const sW_original = sourceFrameConfig.width
    const sH_original = sourceFrameConfig.height
    


    const [dx2, dy2] = isometricToScreen({
        x:position.x- isoOffset.x +1,
        y:position.y- isoOffset.y,
        z:position.z- isoOffset.z
    });
    //drawSquare(dx,dy)
    //drawSquare(dx2,dy2)
    // console.log(position)
    // console.log(redimension)
    // console.log(
    //     dx, dy, // Usa dx y dy directamente
    //     (dx2-dx), (dy2-dy)  // Destination (canvas)
    // )
    ///const dW = 128*Math.sqrt(3)
    //const dH = 128*Math.sqrt(3) 
    isometricCtx.drawImage(
        spriteSheet,
        sX, sY, sW_original, sH_original, // Source (spritesheet)
        dx, dy, // Usa dx y dy directamente
        128*Math.sqrt(3), 128*Math.sqrt(3)  // Destination (canvas)
    );    

    // if (needsFlip) {
    //     console.log("true")
    //     isometricCtx.translate(objectAnchorScreenX, objectAnchorScreenY);
    //     isometricCtx.scale(-1, 1);
    //     isometricCtx.drawImage(
    //         spriteSheet,
    //         sX, sY, sW_original, sH_original,
    //         -scaledSpriteAnchorOffsetX, -scaledSpriteAnchorOffsetY, dW, dH // Usa offset negativo
    //     );
    // } else {
    //     isometricCtx.drawImage(
    //         spriteSheet,
    //         sX, sY, sW_original, sH_original, // Source (spritesheet)
    //         dx, dy, // Usa dx y dy directamente
    //         dW, dH                   // Destination (canvas)
    //     );
    // }

}