import { isometricCtx } from "../canvas";
import { isometricToScreen, 
        TILE_HEIGHT_HALF as TILE_HEIGHT_HALF_UNSCALED, 
        TILE_WIDTH_HALF as TILE_WIDTH_HALF_UNSCALED 
    } from "../tools/isometric_calculation";
import { getScaleToFit } from "../tools/math";
import { footprintSpan, DIR_VEC } from "./utils"; // Asegúrate que footprintSpan esté importado
import { MovingObject, Orientation } from "./types"; // Importar Frame si no está ya
import { tileRealSize } from "./tileSize"; // Para obtener el tamaño de una loseta real en pantalla
import { Frame } from "../../spritesheetJson/interface";

/**
 * Draws a multi-tile isometric object.
 * Assumes the sprite image covers the entire footprint of the object.
 * The object's position is the anchor tile (e.g., stern).
 * The sprite's anchorOffset (from SpriteJSONData) is relative to the sprite's top-left corner
 * and indicates the point that should align with the base center of the object's footprint.
 *
 * @param entity The MovingObject to draw.
 */
export function drawMultiTileObject(entity:MovingObject) {
    if (!entity.spriteJSON?.img) {
        console.warn(`Objeto ${entity.id} sin spriteJSON.img`);
        return;
    }
    // entity.position.x = 39
    // entity.position.y = 39
    // entity.redimension.length = 1
    // entity.redimension.width = 1
    // entity.orientation ="NW"

    const spriteSheet = entity.spriteJSON.img;
    const orientation:Orientation = entity.orientation;
    const size = entity.redimension;
    const position = entity.position; // Esta es la posición de la loseta de anclaje del objeto

    // Get the frame configuration for the current orientation
    let sourceFrameConfig: Frame | undefined;
    let needsFlip = false;
    if(!entity.spriteSelected) return false
    entity.spriteJSON.sprites[entity.spriteSelected]
    switch (orientation) {
        case "NW":
            sourceFrameConfig = entity.spriteJSON.sprites[entity.spriteSelected].NW?.[0];
            break;
        case "NE":
            sourceFrameConfig = entity.spriteJSON.sprites[entity.spriteSelected].NW?.[0];
            needsFlip = true;
            break;
        case "SE":
            sourceFrameConfig = entity.spriteJSON.sprites[entity.spriteSelected].SE?.[0];
            break;
        case "SW":
            sourceFrameConfig = entity.spriteJSON.sprites[entity.spriteSelected].SE?.[0];
            needsFlip = true;
            break;
    }

    if (!sourceFrameConfig) {
        console.warn(`No se encontró configuración de frame para objeto ${entity.id} con orientación ${orientation}`);
        return;
    }

    const sX = sourceFrameConfig.startX;
    const sY = sourceFrameConfig.startY;
    const sW_original = sourceFrameConfig.width;
    const sH_original = sourceFrameConfig.height;
    const spriteAnchorOffsetX_original = sourceFrameConfig.anchorOffset?.x ?? (sW_original / 2);
    const spriteAnchorOffsetY_original = sourceFrameConfig.anchorOffset?.y ?? sH_original; // Default: base central Y

    // console.log(`
    // Dibujando objeto ${entity.id}:
    //     Posición isométrica: (${position.x}, ${position.y}, ${position.z})
    //     Ancla sprite original: (${spriteAnchorOffsetX_original}, ${spriteAnchorOffsetY_original})
    //     Dimensiones sprite original: (${sW_original}, ${sH_original})
    //     Orientación: ${orientation}, needsFlip: ${needsFlip}
    //     Tamaño (tiles): ${size.length} x ${size.width}
    // `);


    // 1. Calcular el punto de anclaje del objeto en pantalla (centro de la loseta de anclaje)
    position.z = position.z-1
    let [anchorTileTopScreenX, anchorTileTopScreenY] = isometricToScreen(position);
    let [test1, test2] = isometricToScreen({x:39,y:39,z:0});
    drawSquare(test1, test2,"green")
    const objectAnchorScreenX = anchorTileTopScreenX;
    const objectAnchorScreenY = anchorTileTopScreenY 
                                //+ (TILE_HEIGHT_HALF_UNSCALED * scale); // Centro Y de la loseta de anclaje

    // 2. Calcular las dimensiones que el sprite debe ocupar en pantalla
    //    basado en el tamaño del objeto en losetas (`entity.size`)
    const { horz, vert } = footprintSpan(size, orientation); // horz/vert es en unidades de losetas

    // tileRealSize() ya incluye el 'scale' de la cámara.
    // Estas son las dimensiones del "rectángulo" en pantalla que el sprite debe cubrir.
    const targetSpriteDisplayWidth =  tileRealSize()  * horz
    const targetSpriteDisplayHeight =  tileRealSize()  * vert

    // 3. Calcular el factor de escala para ajustar el sprite original a las dimensiones objetivo
    //    manteniendo la proporción del sprite.
    let actualScaleFactor;
    if (sW_original === 0 || sH_original === 0) { // Sprite original sin dimensiones
        actualScaleFactor = 0;
    } else if (targetSpriteDisplayWidth === 0 || targetSpriteDisplayHeight === 0) { // Área objetivo sin dimensiones
        actualScaleFactor = 0;
    } else {
        actualScaleFactor = getScaleToFit(sW_original, sH_original, targetSpriteDisplayWidth, targetSpriteDisplayHeight);
    }
    
    const dW = sW_original * actualScaleFactor;
    const dH = sH_original * actualScaleFactor;

    // 4. Calcular la posición de dibujado (esquina superior izquierda del sprite en el canvas)
    //    El ancla del sprite (escalada) debe coincidir con el ancla del objeto en pantalla.
    const scaledSpriteAnchorOffsetX = spriteAnchorOffsetX_original * actualScaleFactor;
    const scaledSpriteAnchorOffsetY = spriteAnchorOffsetY_original * actualScaleFactor;

    let dx = objectAnchorScreenX - scaledSpriteAnchorOffsetX;
    let dy = objectAnchorScreenY - scaledSpriteAnchorOffsetY;
    dx = anchorTileTopScreenX
    dy = anchorTileTopScreenY
    // console.log(`
    //     Ancla objeto en pantalla: (${objectAnchorScreenX.toFixed(2)}, ${objectAnchorScreenY.toFixed(2)})
    //     Factor de escala: ${actualScaleFactor.toFixed(3)}
    //     Dimensiones sprite escalado: (${dW.toFixed(2)}, ${dH.toFixed(2)})
    //     Posición de dibujo: dx=${dx.toFixed(2)}, dy=${dy.toFixed(2)}
    // `);
    isometricCtx.save();

    // Apply flip transformation if needed
    if (needsFlip) {
        console.log("true")
        isometricCtx.translate(objectAnchorScreenX, objectAnchorScreenY);
        isometricCtx.scale(-1, 1);
        isometricCtx.drawImage(
            spriteSheet,
            sX, sY, sW_original, sH_original,
            -scaledSpriteAnchorOffsetX, -scaledSpriteAnchorOffsetY, dW, dH // Usa offset negativo
        );
    } else {
        isometricCtx.drawImage(
            spriteSheet,
            sX, sY, sW_original, sH_original, // Source (spritesheet)
            dx, dy, // Usa dx y dy directamente
            dW, dH                   // Destination (canvas)
        );
    }

    isometricCtx.restore();

    // Optional: Draw debug square at the world anchor point
    //drawSquare(anchorTileTopScreenX, anchorTileTopScreenY,"red"); // Usa el ancla del objeto
     //drawSquare(objectAnchorScreenX, objectAnchorScreenY); // Usa el ancla del objeto
}

// Helper for debugging (can be removed later)
function drawSquare(x: number, y: number, color ="#FFFF00" ) {
    const size: number = 15
    isometricCtx.fillStyle = color; // Yellow for anchor point
    isometricCtx.fillRect(x - size / 2, y - size / 2, size, size);
}

// Es necesario que Frame se importe o defina en types.ts si aún no está allí
// Asumiendo que ya está en types.ts como se sugirió anteriormente:
// export interface Frame {
//     startX:number,
//     startY:number,
//     width:number,
//     height:number
//     frames:null|number,
//     anchorOffset?: { x: number, y: number };
// }