import { isometricCtx, mapBufferCtx } from "../../../canvas";
import { isometricToScreen, TILE_HEIGHT_HALF, TILE_WIDTH_HALF } from "../../../tools/isometricTools"; // Importar constantes de tile
import { getScaleToFit } from "../../../tools/math";
import { isoPosition, DynamicObject, Orientation, Frame } from "../../interfaces";
import { scale } from "../../camera"; // Importar scale de la cámara
import { ObjAdministrator } from "../../singletons/objectAdministrator";
import { drawSquere } from "./drawSquere";

export interface universalDrawOptions {
        sprite:string,
        position:isoPosition
        reEscale?:boolean,
        flip?:boolean,
        buffer?:boolean
}
export function universalDraw_new(
    entity:DynamicObject,
    options:universalDrawOptions
){
    const CtxToDraw:CanvasRenderingContext2D = options.buffer?mapBufferCtx:isometricCtx
    if(entity.type ==="floor") console.log("TESTA")
    const defaultOptions:universalDrawOptions = {
        sprite:"base",
        position:{x:0,y:0,z:0},
        reEscale:false,
        flip:false
    }
    const optionsToUse = {...defaultOptions,...options}
    
    // Eliminar hardcoding para pruebas
    const spriteSheetJSON = ObjAdministrator.spriteSheetJSON[entity.type]
    
    if (!spriteSheetJSON?.img) {
        console.warn(`Entidad ${entity.id} (coche) sin spriteJSON.img`);
        return;
    }
    const spritesheet = spriteSheetJSON.img;
    if(entity.type ==="floor") console.log("TESTB")
    const orientation:Orientation = entity.orientation;
    if (!spriteSheetJSON.sprites[optionsToUse.sprite]) {
        console.warn(`El sprite no existe para el objeto ${entity.type}
            id: ${entity.id}: 
            type: ${entity.type}: 
            orientation: ${orientation}
            spriteSelected: ${optionsToUse.sprite}`);
        return;
    }
    const spriteSet = spriteSheetJSON.sprites[optionsToUse.sprite];

    let sourceFrameConfig:Frame | undefined;
    let needsFlip = false;
    if(entity.type ==="floor") console.log("TESTC")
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
        if(entity.type ==="floor") console.log("TESTD")
    if (!sourceFrameConfig) {
        console.warn(`No se encontró configuración de frame 
                entityId:${entity.id}
                entityType:${entity.type}
                orientación: ${orientation} y 
                sprite ${entity.spriteSelected}`);
        return;
    }
    if(entity.type ==="floor") console.log("TESTE")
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
            // @ts-ignore
            spriteAnchorOffsetX_original = data.anchorOffset.x
            // @ts-ignore
            spriteAnchorOffsetY_original = data.anchorOffset.y
        }
    }
    if(entity.type ==="floor") console.log("TESTF")
    // 1. Calcular el punto de anclaje del objeto en pantalla.
    //    Este punto es la superficie superior de la loseta donde se apoya el coche.
    //    entity.position ya debería tener el Z correcto para la capa de objetos.
    let [tileTopX, tileTopY] = isometricToScreen(options.position);
    //drawSquere(tileTopX, tileTopY)
    // objectAnchorScreenX es la coordenada X en pantalla de la "punta" de la loseta (x,y,z).
    const objectAnchorScreenX = tileTopX; // La punta X de la loseta
    // objectAnchorScreenY es la coordenada Y en pantalla de la "punta" superior de la loseta (x,y,z).
    // Esta es la superficie sobre la cual el coche se apoyará.
    const objectAnchorScreenY = tileTopY;
    // 2. Calcular las dimensiones que el sprite debe ocupar en pantalla (el diamante de la loseta)
    //    Estas son las dimensiones del "rectángulo" en pantalla que el sprite debe cubrir (basado en el tamaño de la loseta).
    const targetSpriteDisplayWidth = 2 * TILE_WIDTH_HALF * scale;
    const targetSpriteDisplayHeight = 2 * TILE_HEIGHT_HALF * scale;

    // 3. Calcular el factor de escala para ajustar el sprite original a las dimensiones objetivo
    let actualScaleFactor;
    // Evitar división por cero si el sprite original tiene dimensiones cero
    if(entity.type ==="floor") console.log("TESTG")
    if (sW_original <= 0 || sH_original <= 0) {
        actualScaleFactor = 0;
    } else if (targetSpriteDisplayWidth <= 0 || targetSpriteDisplayHeight <= 0) {
        actualScaleFactor = 0;
    } else {
        actualScaleFactor = getScaleToFit(sW_original, sH_original, targetSpriteDisplayWidth, targetSpriteDisplayHeight);
    }
    
    let dW_sprite = sW_original * actualScaleFactor * Math.sqrt(3);
    let dH_sprite = sH_original * actualScaleFactor * Math.sqrt(3);
    const escaleMultiplier = Math.max(entity.size.length,entity.size.width)
    if(options.reEscale){
         dW_sprite = dW_sprite *escaleMultiplier
         dH_sprite = dH_sprite *escaleMultiplier
    }
    if(entity.type ==="floor") console.log("TESTH")
    // 4. Calcular el offset del ancla del sprite escalado.
    //    Para centrar el dibujo, el punto de anclaje del sprite debe ser su propio centro.
    //    Ignoramos los anchorOffset del JSON si queremos centrar el dibujo.
    let scaledSpriteAnchorOffsetX = 0//dW_sprite / 2;
    let scaledSpriteAnchorOffsetY = dH_sprite / 4;

    if(options.reEscale){
        scaledSpriteAnchorOffsetX = scaledSpriteAnchorOffsetX * escaleMultiplier;
        scaledSpriteAnchorOffsetY = scaledSpriteAnchorOffsetY * escaleMultiplier;
    }
    // 5. Dibujar
    CtxToDraw.save();
    if(entity.type ==="floor") console.log("TESTI")
    if (needsFlip || optionsToUse.flip) {
        // Mover el origen del canvas al punto de anclaje del objeto
        CtxToDraw.translate(objectAnchorScreenX, objectAnchorScreenY);
        // Escalar para espejar horizontalmente
        CtxToDraw.scale(-1, 1);
        // Dibujar la imagen. La posición de dibujado es relativa al nuevo origen (objectAnchorScreenX, objectAnchorScreenY).
        // Necesitamos dibujar de forma que el ancla del sprite (escalada y espejada) coincida con este origen.

        CtxToDraw.drawImage(
            spritesheet,
            sX, sY, sW_original, sH_original,
            -scaledSpriteAnchorOffsetX, // X es negativo porque el ancla está ahora a la "derecha" del origen espejado
            -scaledSpriteAnchorOffsetY, // Y es negativo porque el ancla está "arriba" del origen
            -dW_sprite, dH_sprite // dW_sprite negativo para el flip
        );

    } else {
    if(entity.type ==="floor") console.log("TESTJ")

        // Calcular la posición de dibujado (esquina superior izquierda del sprite en el canvas)
        const drawX = objectAnchorScreenX - scaledSpriteAnchorOffsetX;
        const drawY = objectAnchorScreenY - scaledSpriteAnchorOffsetY;
        if(entity.type ==="floor"){
            console.log(
                sX, sY, 
                sW_original, sH_original,
                drawX, drawY,
                dW_sprite,
                dH_sprite,)
        }
        CtxToDraw.drawImage(
            spritesheet,
            sX, sY, 
            sW_original, sH_original,
            drawX, drawY,
            dW_sprite,
            dH_sprite,
        );
    }
    CtxToDraw.restore();
}
