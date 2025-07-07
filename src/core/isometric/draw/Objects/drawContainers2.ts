import { isometricCtx } from "../../../canvas";
import { shadeColor } from "../../../tools/color";
import { isometricToScreen, TILE_DEPTH_HEIGHT } from "../../../tools/isometricTools";
import { camera } from "../../singletons/camera";
import { DynamicObject, isoPosition } from "../../interfaces";

/**
 * Dibuja un contenedor isométrico (cuboide) usando líneas y rellenos,
 * en lugar de un sprite. El contenedor ocupará una sola loseta de base.
 * @param entity El objeto dinámico a dibujar, que contiene la posición y el tamaño.
 */
export function drawContainer2(entity: DynamicObject) {

    // Dimensiones del contenedor en el mundo isométrico.
    // La base es siempre 1x1 loseta.

    const length =["SE","NW"].includes(entity.orientation)?entity.size.length:entity.size.width;
    const width =["SE","NW"].includes(entity.orientation)?entity.size.width:entity.size.length;
    // La altura se toma del objeto, con un valor por defecto de 1.
    const height = entity.size.height||0.5;

    // Posición base del contenedor (esquina frontal inferior).
    const basePos: isoPosition = {...entity.position,z:entity.position.z};
    // 1. Calcular los 8 vértices del cuboide en coordenadas isométricas.
    const vertices: isoPosition[] = [
        // piso
        { x: basePos.x-length/2,         y: basePos.y-width/2 ,          z: basePos.z },//Norte
        { x: basePos.x + length/2, y: basePos.y-width/2 ,          z: basePos.z }, //Este
        { x: basePos.x + length/2, y: basePos.y + width/2 , z: basePos.z },// Sur
        { x: basePos.x-length/2,         y: basePos.y + width/2 , z: basePos.z },  //Oeste
        // techo
        { x: basePos.x-length/2,         y: basePos.y-width/2 ,          z: basePos.z+height },//Norte
        { x: basePos.x + length/2, y: basePos.y-width/2 ,          z: basePos.z+height }, //Este
        { x: basePos.x + length/2, y: basePos.y + width/2 , z: basePos.z+height },// Sur
        { x: basePos.x-length/2,         y: basePos.y + width/2 , z: basePos.z+height },  //Oeste
        
    ];

    // 2. Proyectar los 8 vértices a coordenadas de pantalla 2D.
    const screenPoints = vertices
                            .map(v => isometricToScreen(v))
                            .map(p => [p[0], p[1]+TILE_DEPTH_HEIGHT/4 * camera.getActualValue().scale]);
                            
    // 3. Definir colores basados en el color de la entidad para dar un efecto 3D.
    const baseColor = entity.color||`#181fdd`// Usar el color de la entidad o un azul por defecto.

    const colors = {
        techo: baseColor,
        paredSW:  shadeColor(baseColor, -20),
        paredSE: shadeColor(baseColor, -20),
    };
    const ctx = isometricCtx;
    ctx.save();


    
    ctx.lineWidth = 1*camera.getActualValue().scale; // Grosor de la línea para los bordes
    ctx.strokeStyle = "black";

    // 4. Dibujar las caras visibles.

    // Cara derecha (NE)
    
    //Piso
    // ctx.beginPath();
    //     ctx.fillStyle = `hsla(${2}, ${94.00}%, ${46.10}%,1)`;
        
    //     ctx.moveTo(screenPoints[0][0], screenPoints[0][1]); // v0
    //     ctx.lineTo(screenPoints[1][0], screenPoints[1][1]); // v1
    //     ctx.lineTo(screenPoints[2][0], screenPoints[2][1]); // v2
    //     ctx.lineTo(screenPoints[3][0], screenPoints[3][1]); // v3
    //     ctx.closePath();
    //     ctx.fill();
    // ctx.stroke();

    //Techo
    ctx.beginPath();
        ctx.fillStyle = colors.techo //`hsla(${2}, ${94.00}%, ${46.10}%,1)`;
        ctx.moveTo(screenPoints[4+0][0], screenPoints[4+0][1]); // p4
        ctx.lineTo(screenPoints[4+1][0], screenPoints[4+1][1]); // p5
        ctx.lineTo(screenPoints[4+2][0], screenPoints[4+2][1]); // p6
        ctx.lineTo(screenPoints[4+3][0], screenPoints[4+3][1]); // p7
        ctx.closePath();
        ctx.fill();
    ctx.stroke();


    // pared SW
    ctx.beginPath();
    ctx.fillStyle = colors.paredSW//`hsla(${2*0.80}, ${94.00*0.80}%, ${46.10*0.80}%,1)`;
        ctx.moveTo(screenPoints[4+3][0], screenPoints[4+3][1]); // p7
        ctx.lineTo(screenPoints[4+2][0], screenPoints[4+2][1]); // p6
        ctx.lineTo(screenPoints[0+2][0], screenPoints[0+2][1]); // p2
        ctx.lineTo(screenPoints[0+3][0], screenPoints[0+3][1]); // p3
        ctx.closePath();
        ctx.fill();
    ctx.stroke();

    // pared SE
    ctx.beginPath();
        ctx.fillStyle = colors.paredSE//`hsla(${2*0.90}, ${94.00*0.90}%, ${46.10*0.90}%,1)`;
        ctx.moveTo(screenPoints[4+1][0], screenPoints[4+1][1]); // p5
        ctx.lineTo(screenPoints[0+1][0], screenPoints[0+1][1]); // p1
        ctx.lineTo(screenPoints[0+2][0], screenPoints[0+2][1]); // p2
        ctx.lineTo(screenPoints[4+2][0], screenPoints[4+2][1]); // p6
        ctx.closePath();
        ctx.fill();
    ctx.stroke();


    ctx.fill();
    ctx.stroke();

    ctx.restore();
}