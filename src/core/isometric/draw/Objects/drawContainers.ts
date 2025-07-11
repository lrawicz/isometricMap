import { isometricCtx } from "../../../canvas";
import { shadeColor } from "../../../tools/color";
import { isometricToScreen, TILE_DEPTH_HEIGHT } from "../../../tools/isometricTools";
import { camera } from "../../singletons/camera";
import { DynamicObject, isoPosition } from "../../interfaces";


function drawPolygon(points: number[][], color: string) {
    const ctx = isometricCtx;
    ctx.lineWidth = camera.getActualValue().scale*1; // Grosor de la línea multiplizado por la camara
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
    const fixAngle = 45
    // Dimensiones del contenedor en el mundo isométrico.
    const length =["SE","NW"].includes(entity.orientation)?entity.size.length:entity.size.width;
    const width =["SE","NW"].includes(entity.orientation)?entity.size.width:entity.size.length;
    // La altura se toma del objeto, con un valor por defecto de 1.
    const height = entity.size.height || 0.5;

    // Posición base del contenedor (esquina frontal inferior).
    const basePos: isoPosition = {...entity.position,z:entity.position.z};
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
    let userRotationDegrees = (entity.info?.rotation || 0)+fixAngle;
    userRotationDegrees -=fixAngle // hasta solucionar el backend
    const angleInRadians = userRotationDegrees * Math.PI / 180;
    const pivotPoint = basePos; // El pivote es la posición central del objeto.
    vertices = vertices.map(vertex => rotatePoint(vertex, pivotPoint, angleInRadians));

    // 3. Proyectar los vértices rotados a coordenadas de pantalla 2D.
    const screenPoints = vertices
                            .map(v => isometricToScreen(v))
                            .map(p => [p[0], p[1]+TILE_DEPTH_HEIGHT/4 * camera.getActualValue().scale]);
                            
    // 4. Definir colores para el sombreado.
    const baseColor = entity.color || `#181fdd`; // Usar el color de la entidad o un azul por defecto.

    // 5. Definir las caras y realizar "Back-face culling" para dibujar solo las visibles.
    let walls = [
        { name: 'norEste',   indices: [4, 5, 1, 0], color: shadeColor(baseColor, -20) }, //shadeColor(baseColor, -20)
        { name: 'surEste',    indices: [5, 6, 2, 1], color: shadeColor(baseColor, -20) },
        { name: 'surOeste',     indices: [6, 7, 3, 2], color: shadeColor(baseColor, -20) },
        { name: 'NorOeste',   indices: [7, 4, 0, 3], color: shadeColor(baseColor, -20) },
    ];
    const roof = { name: 'techo',   indices: [4, 5, 6, 7], color: baseColor }

    // 6. calculamos el MaxX para luego dibujar solo las caras que pasen por ese punto
    const maxXValue:number = walls.reduce((max, wall) => {
        wall.indices.forEach(index => {
            if (vertices[index].x > max)
                max = vertices[index].x;
        });
        return max;
    },0)

    // 7. draw walls
    walls
        .filter((wall)=>
            // Solo dibujamos  si el wall contiene un punto igual a maxXValue 
            // Es una manera rapida de dibujar solo las paredes necesarias
            wall.indices.some((index:number)=>vertices[index].x == maxXValue) 
        )
        .forEach((face:any)=>{
            const polygon = face.indices.map((index:number) => screenPoints[index]);
            drawPolygon(polygon, face.color);
        })
    
    // 8. posteriormente dibujamos el techo
    const roofPolygon = roof.indices.map((index:number) => screenPoints[index]);
    drawPolygon(roofPolygon, roof.color);
}