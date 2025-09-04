import { isometricCtx, mapBufferCtx } from "../../../canvas";
import { isometricToScreen, TILE_HEIGHT_HALF, TILE_WIDTH_HALF } from "../../../tools/isometricTools"; // Importar constantes de tile
import { getScaleToFit } from "../../../tools/isometricTools";
import { camera } from "../../singletons/camera";
import { isoPosition, DynamicObject, Orientation, Frame } from "../../interfaces";
import { ObjAdministrator } from "../../singletons/objectAdministrator";

export interface universalDrawOptions {
        sprite:string,
        position:isoPosition
        reEscale?:number,
        flip?:boolean,
        drawAtCtxBuffer?:boolean
        testing?:boolean
}
export function universalDraw(
    entity:DynamicObject,
    options:universalDrawOptions
){

    const CtxToDraw:CanvasRenderingContext2D = options.drawAtCtxBuffer?mapBufferCtx:isometricCtx
    const defaultOptions:universalDrawOptions = {
        sprite:"base",
        position:{x:0,y:0,z:0},
        reEscale:1,
        flip:false
    }

    const optionsToUse = {...defaultOptions,...options}

    // el sprite se va a redimensionar por 2 motivos diferentes
    const scale ={
        toFitCube: 0, // por el tamaño de la loseta * camara.scale
        object: optionsToUse.reEscale||1, // la escala del objeto en si mismo
    }    
    const spriteSheetJSON = ObjAdministrator.spriteSheetJSON[entity.type]
    
    if (!spriteSheetJSON?.img) {
        console.warn(`Entidad ${entity.id} (coche) sin spriteJSON.img`);
        return;
    }
    const spritesheet = spriteSheetJSON.img;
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
        console.warn(`No se encontró configuración de frame 
                entityId:${entity.id}
                entityType:${entity.type}
                orientación: ${orientation} y 
                sprite ${entity.spriteSelected}`);
        return;
    }
    const sX = sourceFrameConfig.startX
    const sY = sourceFrameConfig.startY
    const sW_original = sourceFrameConfig.width
    const sH_original = sourceFrameConfig.height

    // 1. Calcular el punto de anclaje del objeto en pantalla.
    //    EL punto va a ser el centro de donde se va a dibujar el png (centro tanto horizontal como vertical)
    //    entity.position ya debería tener el Z correcto para la capa de objetos.
    let [canvasDrawPointXtileTopX, canvasDrawPointXtileTopY] = isometricToScreen(options.position);

    // 2. Calcular el tamaño del sprite final

    // 2.a) Primero se calcula el tamaño de una unidad de loseta en escala de la camara
    const losetaEscalada:{width:number,height:number}={
        width: TILE_WIDTH_HALF *2 * camera.getActualValue().scale,
        height: TILE_HEIGHT_HALF*2 * camera.getActualValue().scale
    }

    // 2.b) Calcular el tamaño del sprite final
    // Si la dimension es menor a 0, lo consideramos un error y lo resolvemos luego (*)
    if (sW_original <= 0 || sH_original <= 0 || losetaEscalada.width <= 0 || losetaEscalada.height <= 0) {
        scale.toFitCube = 0
    }else{
        // Calculamos  el factor de escala para ajustar el sprite original a las dimensiones objetivo
        scale.toFitCube = getScaleToFit(sW_original, sH_original, losetaEscalada.width, losetaEscalada.height);
    }
    
    // se multiplica por la raiz de 3 debido a la relacion entre los lados de una loseta y su hipotenusa
    // recordar que la hipotenusa de la loseta es el width o height de cualquier png dibujado
    let dW_sprite = sW_original * scale.toFitCube * Math.sqrt(3); 
    let dH_sprite = sH_original * scale.toFitCube * Math.sqrt(3);
    dW_sprite = dW_sprite *(scale.object||1) //(*) si el valor es 0, que el valor sea 1
    dH_sprite = dH_sprite *(scale.object||1) //(*) si el valor es 0, que el valor sea 1
    
    
    // 3. Calcular el offset del ancla del sprite escalado.
    //    Para centrar el dibujo, el punto de anclaje del sprite debe ser su propio centro.
    //    Ignoramos los anchorOffset del JSON si queremos centrar el dibujo.

    /*  
    const totalScaleFactorY = dH_sprite / sH_original;
    const totalScaleFactorX = dW_sprite / sW_original;

    const scaledSpriteAnchorOffsetX = (sourceFrameConfig.anchorOffset?.x ?? sW_original / 2) * totalScaleFactorX;
    const scaledSpriteAnchorOffsetY = (sourceFrameConfig.anchorOffset?.y ?? sH_original) * totalScaleFactorY;
    */

    let scaledSpriteAnchorOffsetX = dW_sprite / 2 + 
                                        (sourceFrameConfig.anchorOffset?.x || 0)*scale.toFitCube;
    let scaledSpriteAnchorOffsetY = dH_sprite / 2 +
                                        (sourceFrameConfig.anchorOffset?.y || 0)*scale.toFitCube
    if(scale.object===1){
        scaledSpriteAnchorOffsetY+=(dH_sprite *0.1) // Esto es un fix para la seleccion de casillas u objetos
    }else{
        scaledSpriteAnchorOffsetY +=(dH_sprite *0.15)
    }


    // 4. Aplicar rotación (WIP)
    if(entity.type==="boat" && false){
        const [rotationCenterX, rotationCenterY] = isometricToScreen(entity.position);
        CtxToDraw.translate(rotationCenterX, rotationCenterY);
        CtxToDraw.rotate((((30*1)/2) * Math.PI) / 180);
        CtxToDraw.translate(-rotationCenterX, -rotationCenterY);
    }
    
    // 5. Dibujar
    CtxToDraw.save();
    if (needsFlip || optionsToUse.flip) {
        // Mover el origen del canvas al punto de anclaje del objeto
        CtxToDraw.translate(canvasDrawPointXtileTopX, canvasDrawPointXtileTopY);
        // Escalar para espejar horizontalmente
        CtxToDraw.scale(-1, 1);
        // Dibujar la imagen. La posición de dibujado es relativa al nuevo origen (objectAnchorScreenX, objectAnchorScreenY).
        // Necesitamos dibujar de forma que el ancla del sprite (escalada y espejada) coincida con este origen.
        CtxToDraw.drawImage(
            spritesheet,
            sX, sY, sW_original, sH_original,
            (-scaledSpriteAnchorOffsetX+dW_sprite), // X es negativo porque el ancla está ahora a la "derecha" del origen espejado
            -scaledSpriteAnchorOffsetY, // Y es negativo porque el ancla está "arriba" del origen
            -dW_sprite, dH_sprite // dW_sprite negativo para el flip
        );
    } else {
        // Calcular la posición de dibujado (esquina superior izquierda del sprite en el canvas)

        const drawX = canvasDrawPointXtileTopX - scaledSpriteAnchorOffsetX;
        const drawY = canvasDrawPointXtileTopY - scaledSpriteAnchorOffsetY;
        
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
