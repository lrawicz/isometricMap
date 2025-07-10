import { isometricCtx } from "../../../canvas";
import { shadeColor } from "../../../tools/color";
import { isometricToScreen, TILE_DEPTH_HEIGHT } from "../../../tools/isometricTools"; // Asegúrate de que TILE_DEPTH_HEIGHT esté exportado
import { camera } from "../../singletons/camera";
import { DynamicObject, isoPosition } from "../../interfaces";

/**
 * Rota un punto (x, y) alrededor de un punto de pivote (px, py).
 * @param point El punto a rotar.
 * @param pivot El punto central de la rotación.
 * @param angleInRadians El ángulo de rotación en radianes.
 * @returns La nueva posición del punto.
 */
function rotatePoint(point: isoPosition, pivot: isoPosition, angleInRadians: number): isoPosition {
    const cos = Math.cos(angleInRadians);
    const sin = Math.sin(angleInRadians);

    const dx = point.x - pivot.x;
    const dy = point.y - pivot.y;

    const newX = pivot.x + (dx * cos - dy * sin);
    const newY = pivot.y + (dx * sin + dy * cos);

    return { x: newX, y: newY, z: point.z };
}

/**
 * Dibuja un contenedor isométrico (cuboide) usando líneas y rellenos,
 * en lugar de un sprite. El contenedor ocupará una sola loseta de base.
 * @param entity El objeto dinámico a dibujar, que contiene la posición y el tamaño.
 */
export function drawContainer2(entity: DynamicObject,puntoDeRotacion?:isoPosition) {
    const ctx = isometricCtx;
    ctx.save(); // Guardar el estado del contexto para no afectar otros dibujos.

    // Dimensiones del contenedor en el mundo isométrico.
    // La base es siempre 1x1 loseta.
    const length =["SE","NW"].includes(entity.orientation)?entity.size.length:entity.size.width;
    const width =["SE","NW"].includes(entity.orientation)?entity.size.width:entity.size.length;
    // La altura se toma del objeto, con un valor por defecto de 1.
    const height = entity.size.height || 0.5;

    // Posición base del contenedor (esquina frontal inferior).
    const basePos: isoPosition = {...entity.position,z:entity.position.z};
    // 1. Calcular los 8 vértices del cuboide en su posición original (sin rotar).
    let vertices: isoPosition[] = [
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

    // 2. Rotar los vértices si es necesario.
    let rotationAngleDegrees = entity.info?.rotation || 0;
    rotationAngleDegrees = 0
    if (rotationAngleDegrees !== 0) {
        const angleInRadians = rotationAngleDegrees * Math.PI / 180;
        const pivotPoint = basePos; // El pivote es la posición central del objeto.
        
        vertices = vertices.map(vertex => rotatePoint(vertex, pivotPoint, angleInRadians));
    }

    // 3. Proyectar los vértices (rotados o no) a coordenadas de pantalla 2D.
    const screenPoints = vertices
                            .map(v => isometricToScreen(v))
                            .map(p => [p[0], p[1]+TILE_DEPTH_HEIGHT/4 * camera.getActualValue().scale]);
                            
    // 4. Definir colores para el sombreado.
    const baseColor = entity.color||`#181fdd`// Usar el color de la entidad o un azul por defecto.

    const colors = {
        techo: baseColor,
        paredSW:  shadeColor(baseColor, -20),
        paredSE: shadeColor(baseColor, -20),
    };
    
    ctx.lineWidth = 1*camera.getActualValue().scale; // Grosor de la línea para los bordes
    ctx.strokeStyle = "black";

    // 5. Dibujar las caras visibles usando los puntos proyectados.

    // Cara derecha (NE)
    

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

    ctx.restore(); // Restaurar el estado del contexto.
}