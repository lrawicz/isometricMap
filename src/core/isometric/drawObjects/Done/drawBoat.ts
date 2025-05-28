import { Frame } from "../../../../jsonData/interface";
import { isometricCtx } from "../../../canvas";
import { isometricToScreen, TILE_HEIGHT_HALF, TILE_WIDTH_HALF } from "../../../tools/isometric_calculation"; // Importar constantes de tile
import { getScaleToFit } from "../../../tools/math";
import { MovingObject, Orientation } from "../../types";
import { scale } from "../../camera"; // Importar scale de la cámara

export function drawBoat(entity: MovingObject) {
    let length =entity.size.length
    length = 2
    entity.position.x= 37
    entity.position.y= 37
    entity.orientation = "NE"
    let savePosition = JSON.parse(JSON.stringify(entity.position))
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
        drawPart(entity)    
   

        //body 
        entity.spriteSelected = "body"
        for (let index = 0; index < length-2; index++) {
            entity.position.x = savePosition.x+ difPosition[entity.orientation].x*(index+1) 
            entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(index+1)
            drawPart(entity)    
        }
        //popa
        entity.spriteSelected="proa"
        entity.position.x = savePosition.x + difPosition[entity.orientation].x*(length-1)
        entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(length-1)
        drawPart(entity) 

    }

    if(["NW","NE"].includes(entity.orientation)){
        //proa 
        entity.spriteSelected="proa"
        entity.position.x = savePosition.x + difPosition[entity.orientation].x*(length-1)
        entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(length-1)
        drawPart(entity)    

        //body 
        entity.spriteSelected = "body"
        for (let index = 0; index < length-2; index++) {
            entity.position.x = savePosition.x+ difPosition[entity.orientation].x*(index+1) 
            entity.position.y = savePosition.y+ difPosition[entity.orientation].y*(index+1)
            drawPart(entity)    
        }
        //popa
        entity.spriteSelected =  "popa"
        entity.position.y = savePosition.y
        entity.position.x = savePosition.x 
        drawPart(entity)    

    }

}

function drawPart(entity: MovingObject) {
    // Eliminar hardcoding para pruebas
    
    if (!entity.spriteJSON?.img) {
        console.warn(`Entidad ${entity.id} (coche) sin spriteJSON.img`);
        return;
    }
    const spritesheet = entity.spriteJSON.img;

    const orientation:Orientation = entity.orientation;
    entity.spriteSelected = entity.spriteSelected === undefined ? "base" : entity.spriteSelected;
    if (!entity.spriteSelected || !entity.spriteJSON.sprites[entity.spriteSelected]) {
        console.warn(`Sprite no seleccionado o no definido para la entidad ${entity.id}: ${entity.spriteSelected}`);
        return;
    }
    const spriteSet = entity.spriteJSON.sprites[entity.spriteSelected];

    let sourceFrameConfig: Frame | undefined;
    let needsFlip = false;
    
    switch (orientation) {
        case "NW":
            sourceFrameConfig = spriteSet.NW?.[0];
            break;
        case "NE":
            sourceFrameConfig = spriteSet.NW?.[0]; // Asume que NE usa NW espejado
            needsFlip = true;
            break;
        case "SE":
            sourceFrameConfig = spriteSet.SE?.[0];
            break;
        case "SW":
            sourceFrameConfig = spriteSet.SE?.[0]; // Asume que SW usa SE espejado
            needsFlip = true;
            break;
        }

    if (!sourceFrameConfig) {
        console.warn(`No se encontró configuración de frame para ${entity.id} con orientación ${orientation} y sprite ${entity.spriteSelected}`);
        return;
    }

    const sX = sourceFrameConfig.startX
    const sY = sourceFrameConfig.startY
    const sW_original = sourceFrameConfig.width
    const sH_original = sourceFrameConfig.height
    // Usar el centro del sprite si no hay anchorOffset, o el anchorOffset proporcionado
    // NOTA IMPORTANTE PARA EL JSON (ej. car.json):
    // - `anchorOffset.x`: Debería ser la coordenada X (desde el borde izquierdo del frame del sprite)
    //   que corresponde al CENTRO HORIZONTAL del coche. Si el coche está centrado en el frame,
    //   sería `sW_original / 2`. Un valor incorrecto aquí puede hacer que el coche parezca descentrado
    //   y ocupe más espacio del esperado hacia un lado.
    // - `anchorOffset.y`: Debería ser la coordenada Y (desde el borde superior del frame del sprite)
    //   que corresponde a la BASE del coche (donde las ruedas tocan el suelo).
    //   Si el coche ocupa toda la altura del frame y su base está en el borde inferior, sería `sH_original`.
    let spriteAnchorOffsetX_original = 0
    let spriteAnchorOffsetY_original = 0
    if(spriteSet[orientation] && spriteSet[orientation].length >0){
        const data = spriteSet[orientation][0]
        if(data){
            spriteAnchorOffsetX_original = data.anchorOffset.x
            spriteAnchorOffsetY_original = data.anchorOffset.y
        }
    }
    
    // 1. Calcular el punto de anclaje del objeto en pantalla.
    //    Este punto es la superficie superior de la loseta donde se apoya el coche.
    //    entity.position ya debería tener el Z correcto para la capa de objetos.
    let [tileTopX, tileTopY] = isometricToScreen(entity.position);
    //drawSquere(tileTopX, tileTopY)
    // objectAnchorScreenX es la coordenada X en pantalla de la "punta" de la loseta (x,y,z).
    const objectAnchorScreenX = tileTopX; // La punta X de la loseta
    // objectAnchorScreenY es la coordenada Y en pantalla de la "punta" superior de la loseta (x,y,z).
    // Esta es la superficie sobre la cual el coche se apoyará.
    const objectAnchorScreenY = tileTopY;
    // 2. Calcular las dimensiones que el sprite debe ocupar en pantalla (el diamante de la loseta)
    //    Estas son las dimensiones del "rectángulo" en pantalla que el sprite debe cubrir.
    const targetSpriteDisplayWidth = 2 * TILE_WIDTH_HALF * scale;
    const targetSpriteDisplayHeight = 2 * TILE_HEIGHT_HALF * scale;

    // 3. Calcular el factor de escala para ajustar el sprite original a las dimensiones objetivo
    let actualScaleFactor;
    if (sW_original === 0 || sH_original === 0) {
        actualScaleFactor = 0;
    } else if (targetSpriteDisplayWidth === 0 || targetSpriteDisplayHeight === 0) {
        actualScaleFactor = 0;
    } else {
        actualScaleFactor = getScaleToFit(sW_original, sH_original, targetSpriteDisplayWidth, targetSpriteDisplayHeight);
    }
    
    const dW_sprite = sW_original * scale;
    const dH_sprite = sH_original * scale;

    // 4. Calcular el offset del ancla del sprite escalado
    const scaledSpriteAnchorOffsetX = spriteAnchorOffsetX_original * actualScaleFactor;
    const scaledSpriteAnchorOffsetY = spriteAnchorOffsetY_original * actualScaleFactor;

    // 5. Dibujar
    isometricCtx.save();

    if (needsFlip) {
        // Mover el origen del canvas al punto de anclaje del objeto
        isometricCtx.translate(objectAnchorScreenX, objectAnchorScreenY);
        // Escalar para espejar horizontalmente
        isometricCtx.scale(-1, 1);
        // Dibujar la imagen. La posición de dibujado es relativa al nuevo origen (objectAnchorScreenX, objectAnchorScreenY).
        // Necesitamos dibujar de forma que el ancla del sprite (escalada y espejada) coincida con este origen.

        isometricCtx.drawImage(
            spritesheet,
            sX, sY, sW_original, sH_original,
            -scaledSpriteAnchorOffsetX , // X es negativo porque el ancla está ahora a la "derecha" del origen espejado
            -scaledSpriteAnchorOffsetY , // Y es negativo porque el ancla está "arriba" del origen
            -dW_sprite, dH_sprite
        );
    } else {
        // Calcular la posición de dibujado (esquina superior izquierda del sprite en el canvas)
        const drawX = objectAnchorScreenX - scaledSpriteAnchorOffsetX;
        const drawY = objectAnchorScreenY - scaledSpriteAnchorOffsetY;
        isometricCtx.drawImage(
            spritesheet,
            sX, sY, sW_original, sH_original,
            drawX, drawY,
            dW_sprite,
            dH_sprite,
        );
    }

    isometricCtx.restore();

    // // Opcional: Dibujar un punto en el ancla del objeto para depuración
    // isometricCtx.fillStyle = "red";
    // isometricCtx.fillRect(objectAnchorScreenX - 2, objectAnchorScreenY - 2, 4, 4);
    // // Opcional: Dibujar un punto en la esquina superior de la loseta
    // isometricCtx.fillStyle = "blue";
    // isometricCtx.fillRect(tileTopX - 2, tileTopY - 2, 4, 4);
}
