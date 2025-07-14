import { isometricCtx } from "../../../canvas";
import { shadeColor } from "../../../tools/color";
import { isometricToScreen, TILE_DEPTH_HEIGHT } from "../../../tools/isometricTools";
import { camera } from "../../singletons/camera";
import { DynamicObject, isoPosition } from "../../interfaces";

/**
 * Rota un vector 2D (normal en el plano XY) alrededor del origen.
 * @param vec El vector a rotar.
 * @param angle El ángulo de rotación en radianes.
 * @returns El nuevo vector rotado.
 */
function rotateVector(vec: {x: number, y: number}, angle: number): {x: number, y: number} {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
        x: vec.x * cos - vec.y * sin,
        y: vec.x * sin + vec.y * cos
    };
}

function drawPolygon(points: number[][], color: string) {
    const ctx = isometricCtx;
    ctx.lineWidth = camera.getActualValue().scale*0.5; // Grosor de la línea multiplizado por la camara
    ctx.strokeStyle = "black";
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i][0], points[i][1]);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
}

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
export function drawContainer(entity: DynamicObject) {
    // Dimensiones del contenedor en el mundo isométrico.
    const length:number =entity.size.length
    const width:number =entity.size.width

    // La altura se toma del objeto, con un valor por defecto de 1.
    const height = entity.size.height || 0.5;

    // Posición base del contenedor (esquina frontal inferior).
    const basePos: isoPosition = {...entity.position};
    // 1. Calcular los 8 vértices del cuboide en su posición original (sin rotar).
    // se calcula todo como si el cuboide mirase al SurEete
    const floor : isoPosition[] = [
        { x: basePos.x-length/2,     y: basePos.y-width/2,  z: basePos.z }, //punto Norte
        { x: basePos.x+length/2,     y: basePos.y-width/2,  z: basePos.z }, //punto Este
        { x: basePos.x+length/2,     y: basePos.y+width/2,  z: basePos.z }, //punto Sur
        { x: basePos.x-length/2,     y: basePos.y+width/2,  z: basePos.z }, //punto Oeste
    ]
    let vertices: isoPosition[] = [
        // floor
        floor[0],
        floor[1],
        floor[2],
        floor[3],
        // roof, el techo es lo mismo que el piso, pero se le suma la altura del cuboide al z
        {...floor[0],z:floor[0].z+height},
        {...floor[1],z:floor[1].z+height},
        {...floor[2],z:floor[2].z+height},
        {...floor[3],z:floor[3].z+height},
    ];

    // 2. Rotar los vértices

    // el esquema original se pense para un angulo de -45 (o mirando al SE)
    // el +45 corrige el sistema haciendo que el valor 0 sea dibujar hacia el norte
    //entity.rotation = 45*3
    const userRotationDegrees = (entity.rotation?.value || 0) +45
    const angleInRadians = userRotationDegrees * Math.PI / 180;
    if(entity.rotationFromServer && entity.rotation){
        let pivotPoint:isoPosition = (entity.rotationFromServer?.anclePoint ==="self")?
                                        basePos:entity.rotationFromServer.anclePoint
        vertices = vertices.map(vertex => rotatePoint(vertex, pivotPoint, angleInRadians));
    }

    // 3. Proyectar los vértices rotados a coordenadas de pantalla 2D.
    const screenPoints = vertices
                            .map(v => isometricToScreen(v))
                            .map(p => [p[0], p[1]+TILE_DEPTH_HEIGHT/4 * camera.getActualValue().scale]);
                            
    // 4. Definir colores para el sombreado.
    const baseColor = entity.color || `#181fdd`; // Usar el color de la entidad o un azul por defecto.

    // 5. Definir las caras y realizar "Back-face culling" para dibujar solo las visibles.
    const allWalls = [
        // Cara Norte (originalmente 'norEste' en el código anterior, enfrenta a -Y)
        { name: 'north',   indices: [4, 5, 1, 0], normal: {x: 0, y: -1}, color: shadeColor(baseColor, -20) },
        // Cara Este (originalmente 'surEste', enfrenta a +X)
        { name: 'east',    indices: [5, 6, 2, 1], normal: {x: 1, y: 0}, color: shadeColor(baseColor, -20) },
        // Cara Sur (originalmente 'surOeste', enfrenta a +Y)
        { name: 'south',   indices: [6, 7, 3, 2], normal: {x: 0, y: 1}, color: shadeColor(baseColor, -20) },
        // Cara Oeste (originalmente 'NorOeste', enfrenta a -X)
        { name: 'west',    indices: [7, 4, 0, 3], normal: {x: -1, y: 0}, color: shadeColor(baseColor, -20) },
    ];
    // Vector de vista de la cámara simplificado en el plano XY isométrico.
    // Basado en isometricToScreen, la cámara mira desde el "Sur-Este" del mundo isométrico.
    // Por lo tanto, un vector que apunta desde el objeto hacia la cámara sería (-1, -1).
    // Usamos este vector para el producto punto para determinar la visibilidad.
    const cameraViewVector = {x: 1, y: 1}; 

    const roof = { name: 'techo',   indices: [4, 5, 6, 7], color: baseColor }

    let visibleWalls: any[] = [];

    // 6. Realizar "Back-face culling" para dibujar solo las caras laterales visibles ("frontales").
    allWalls.forEach(wall => {
        // Rotar la normal de la cara por el mismo ángulo que el objeto.
        const rotatedNormal = rotateVector(wall.normal, angleInRadians);

        // Calcular el producto punto de la normal rotada y el vector de vista de la cámara.
        // Si el producto punto es positivo, la cara está orientada hacia la cámara y es visible.
        const dotProduct = rotatedNormal.x * cameraViewVector.x + rotatedNormal.y * cameraViewVector.y;

        if (dotProduct > 0) {
            visibleWalls.push(wall);
        }
    });


    // Dibujar las caras laterales visibles.
    visibleWalls.forEach((face:any)=>{
        const polygon = face.indices.map((index:number) => screenPoints[index]);
        drawPolygon(polygon, face.color);
    });
    
    
    // 8. posteriormente dibujamos el techo
    const roofPolygon = roof.indices.map((index:number) => screenPoints[index]);
    drawPolygon(roofPolygon, roof.color);
}