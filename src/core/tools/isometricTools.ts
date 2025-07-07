import { maxZLevel } from "../../data/Zlevel";
import { isometricCanvas } from "../canvas";
import { camera } from "../isometric/singletons/camera";
import { mapAdministrator } from "../isometric/singletons/mapAdministrator";
import { isoPosition, DynamicObject } from "../isometric/interfaces";


// Variables globales (ajusta según sea necesario)
//let camera: { x: number; y: number } = { x: 0, y: 0 }; // Posición de la cámara
// --- Constantes para Proyección Isométrica Real ---
// Decide una longitud base para la proyección de una unidad isométrica en pantalla (L).
// Por ejemplo, si una unidad de tu mundo isométrico debe medir 64px en la dirección Z en pantalla (sin zoom):

const unidad_base = 128
export const TILE_DEPTH_HEIGHT: number = 91; // Altura en pantalla por unidad de Z ( L )
export const TILE_HEIGHT_HALF: number = unidad_base * Math.sin(Math.PI / 6); // L * sin(30°) = L * 0.5
export const TILE_WIDTH_HALF: number = unidad_base * Math.cos(Math.PI / 6); // L * cos(30°) ≈ L * 0.866

/*
   Nota: En el "isométrico de videojuego" común (dimétrico 2:1), si TILE_HEIGHT_HALF es 32,
   TILE_WIDTH_HALF sería 64. Esto es diferente de la proyección isométrica real.
*/

interface IsometricPosition {
  x: number;
  y: number;
  z: number;
}

interface ScreenPosition {
  x: number;
  y: number;
}

/**
 * Convierte coordenadas isométricas a coordenadas de pantalla.
 * Utiliza las constantes TILE_WIDTH_HALF, TILE_HEIGHT_HALF y TILE_DEPTH_HEIGHT
 * definidas para la proyección isométrica real.
 * @param isoPos La posición isométrica (x, y, z).
 * @returns La posición en pantalla (x, y).
 */
export function isometricToScreen(isoPos: isoPosition):[number, number] {
  // Proyección base
  const screenX_base: number = (isoPos.x - isoPos.y) * TILE_WIDTH_HALF;
  const screenY_base: number = (isoPos.x + isoPos.y) * TILE_HEIGHT_HALF;

  // Aplicar Z (profundidad/altura)
  // En una proyección isométrica real, Z afecta directamente a la coordenada Y de la pantalla.
  // Si Z positivo es "hacia arriba" en el mundo, se resta de la Y de pantalla (que aumenta hacia abajo).
  const screenY_with_Z: number = screenY_base - isoPos.z * TILE_DEPTH_HEIGHT;

  // Aplicar zoom y cámara
  const finalScreenX: number = screenX_base * camera.getActualValue().scale - camera.getActualValue().x;
  const finalScreenY: number = screenY_with_Z * camera.getActualValue().scale - camera.getActualValue().y;
  return [finalScreenX,finalScreenY]
}

/**
 * Convierte coordenadas de pantalla a un array de posibles posiciones isométricas,
 * considerando la profundidad hasta un maxZ.
 * Utiliza las constantes TILE_WIDTH_HALF, TILE_HEIGHT_HALF y TILE_DEPTH_HEIGHT
 * definidas para la proyección isométrica real.
 * @param screenPos La posición en pantalla (x, y).
 * @param maxZ La profundidad máxima a considerar.
 * @returns Un array de posibles posiciones isométricas (x, y, z).
 */
export function screenToIsometric(
  screenPos: ScreenPosition, 
  maxZ: number,
  steps:number=1
): IsometricPosition[] {
  const possiblePositions: IsometricPosition[] = [];

  for (let z = 0; z <= maxZ; z=z+steps) {
    possiblePositions.push(screenToIsometricAtZ(screenPos, z));
  }
  return possiblePositions
}
export function screenToIsometricAtZ(screenPos: ScreenPosition, z: number,floor:boolean= false): IsometricPosition {
  const adjustedScreenX: number = (screenPos.x + camera.getActualValue().x) / camera.getActualValue().scale;
  const adjustedScreenY: number = (screenPos.y + camera.getActualValue().y) / camera.getActualValue().scale;

  // Considerar el desplazamiento Z para la Y de pantalla actual
  // screenY_with_Z = (isoX + isoY) * TILE_HEIGHT_HALF - z * TILE_DEPTH_HEIGHT  (original)
  // adjustedScreenY (que es screenY_with_Z / scale) = ((isoX + isoY) * TILE_HEIGHT_HALF - z * TILE_DEPTH_HEIGHT) / scale
  // (adjustedScreenY * scale + z * TILE_DEPTH_HEIGHT * scale) / scale = (isoX + isoY) * TILE_HEIGHT_HALF
  // adjustedScreenY + z * TILE_DEPTH_HEIGHT = (isoX + isoY) * TILE_HEIGHT_HALF
  // Esta es la Y de pantalla efectiva para el plano Z=0 si el tile estuviera en la capa z actual.
  const yForPlaneZ0: number = adjustedScreenY + z * TILE_DEPTH_HEIGHT;

  // Fórmulas inversas para la proyección isométrica (despejando isoX e isoY):
  // adjustedScreenX = (isoX - isoY) * TILE_WIDTH_HALF
  // yForPlaneZ0   = (isoX + isoY) * TILE_HEIGHT_HALF

  // isoX = ( adjustedScreenX / TILE_WIDTH_HALF + yForPlaneZ0 / TILE_HEIGHT_HALF ) / 2
  // isoY = ( yForPlaneZ0 / TILE_HEIGHT_HALF - adjustedScreenX / TILE_WIDTH_HALF ) / 2

  const isoX: number =
    (adjustedScreenX / TILE_WIDTH_HALF + yForPlaneZ0 / TILE_HEIGHT_HALF) / 2;
  const isoY: number =
    (yForPlaneZ0 / TILE_HEIGHT_HALF - adjustedScreenX / TILE_WIDTH_HALF) / 2;

  // Redondear a las coordenadas de la grilla más cercanas
  const roundedIsoX = isoX+0.5;
  const roundedIsoY = isoY+0.5;
  if (floor){
    return{ x: Math.round(roundedIsoX), y: Math.round(roundedIsoY), z: z };
  }else{
    return{ x: roundedIsoX, y: roundedIsoY, z: z };
  }
}

export function isoQuickSort(entities:DynamicObject[]):DynamicObject[] {
  if (entities.length <= 1) return entities

  let pivot = entities[0];
  let leftArr = [];
  let rightArr = [];

  for (let i = 1; i < entities.length; i++) {
    if ((entities[i].sorting??0) < (pivot.sorting??0)) {
    leftArr.push(entities[i]);
    } else {
      rightArr.push(entities[i]);
    }
  }

  return [...isoQuickSort(leftArr), pivot, ...isoQuickSort(rightArr)];
};
/**
 * Calcula el rango aproximado de coordenadas isométricas (X, Y, Z) que son visibles
 * en la pantalla actual, considerando la cámara, el zoom y todos los niveles Z.
 * Devuelve un rango rectangular que abarca las proyecciones de las esquinas de la pantalla
 * en cada nivel Z, más un padding.
 * @param casillaDeExceso En caso de que el campo de vision sea mayor o igual a algun limite del mapa,
 *                        le agrega algunas casillas extras para dibujar los objetos que se van del mapa
 * @returns Un objeto con las coordenadas mínimas y máximas visibles en X, Y, y Z.
 */
export function getVisibleIsometricRange(casillaDeExceso:number= 0): { 
  minX: number, maxX: number, 
  minY: number, maxY: number, 
  minZ: number, maxZ: number } {
  const canvasWidth = isometricCanvas.width;
  const canvasHeight = isometricCanvas.height;

  // Define the four corners of the canvas in screen coordinates
  const screenCorners: ScreenPosition[] = [
      { x: 0, y: 0 }, // Top-left
      { x: canvasWidth, y: 0 }, // Top-right
      { x: 0, y: canvasHeight }, // Bottom-left
      { x: canvasWidth, y: canvasHeight } // Bottom-right
  ];

  let minIsoX = Infinity;
  let maxIsoX = -Infinity;
  let minIsoY = Infinity;
  let maxIsoY = -Infinity;

  // Iterate through all possible Z levels
  for (let z = 0; z <= maxZLevel; z++) {
      // For each Z level, convert the screen corners to isometric coordinates
      screenCorners.forEach(corner => {
          const isoPos:IsometricPosition = screenToIsometricAtZ(corner, z,true);

          // Update min/max X and Y
          if (!isNaN(isoPos.x)) { // Check for valid conversion
              minIsoX = Math.min(minIsoX, isoPos.x);
              maxIsoX = Math.max(maxIsoX, isoPos.x);
          }
          if (!isNaN(isoPos.y)) { // Check for valid conversion
              minIsoY = Math.min(minIsoY, isoPos.y);
              maxIsoY = Math.max(maxIsoY, isoPos.y);
          }
      });
  }

  // Add some padding to account for objects/tiles spanning multiple tiles or having large sprites
  const padding = 5; // Example padding in tiles - adjust as needed

  return {
      minX: Math.max(minIsoX - padding,-casillaDeExceso),
      maxX: Math.min(maxIsoX + padding,mapAdministrator.getActiveMap()[0][0].length-1+casillaDeExceso),
      minY: Math.max(minIsoY - padding,-casillaDeExceso),
      maxY: Math.min(maxIsoY + padding,mapAdministrator.getActiveMap()[0].length-1+casillaDeExceso),
      minZ: 0, // Visible Z range is always the full map Z range
      maxZ: Math.min(maxZLevel,mapAdministrator.getActiveMap().length-1)
  };
}

export type areaOfObject={
  minX:number,
  maxX:number,
  minY:number,
  maxY:number,
  minZ:number,
  maxZ:number
}
export function getAreaOfObject_inScreen(entity:DynamicObject):[number, number][]{
  const exLength = ["NW","SE"].includes(entity.orientation)?entity.size.width||1:entity.size.length||1
  const exWidth = ["NW","SE"].includes(entity.orientation)?entity.size.length||1:entity.size.width||1

  
  let points:isoPosition[] =[]
  //Norte
  points.push({
      x:entity.position.x-exWidth/2,
      y:entity.position.y -exLength/2,
      z:entity.position.z
    })
  //Este
  points.push({
      x:entity.position.x +exWidth/2,
      y:entity.position.y -exLength/2,
      z:entity.position.z
    })
  //Sur
  points.push({
    x:entity.position.x +exWidth/2,
    y:entity.position.y +exLength/2,
    z:entity.position.z
  })
  //Oeste
  points.push({
    x:entity.position.x -exWidth/2,
    y:entity.position.y +exLength/2,
    z:entity.position.z
  })

  return points.map(point=>isometricToScreen(point))
}
export function getAreaOfObject_inMap(entity:DynamicObject):areaOfObject{
  let result = getAreaOfObject(entity)
  return {
    minX:result.minX +entity.position.x,
    maxX:result.maxX +entity.position.x,
    
    minY:result.minY +entity.position.y,
    maxY:result.maxY +entity.position.y,

    minZ:result.minZ +entity.position.z,
    maxZ:result.maxZ +entity.position.z,

  }
}
export function getAreaOfObject(entity:DynamicObject):areaOfObject{
  
  const exLength = ["NW","SE"].includes(entity.orientation)?entity.size.width||1:entity.size.length||1
  const exWidth = ["NW","SE"].includes(entity.orientation)?entity.size.length||1:entity.size.width||1
  const minY= (0.5 -(exLength/2))
  const maxY= (0.5 +(exLength/2))-1
  const minX= (0.5 -(exWidth/2))
  const maxX= (0.5 +(exWidth/2))-1
  const minZ= 0
  const maxZ= (entity.size.height||1)-1
  return {
    minX,
    maxX,
    minY,
    maxY,
    minZ,
    maxZ
  }
}
export function getScaleToFit(
  imgW: number,
  imgH: number,
  targetW: number,
  targetH: number
) {
  // Elegimos el factor más pequeño para no salirnos del rectángulo
  return Math.min(targetW / imgW, targetH / imgH);
}

