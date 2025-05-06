
import { isometricCanvas } from "../canvas";
import { camera, scale } from "../isometric/camera";
import { LEVEL_HEIGHT, TILE_HEIGHT, TILE_WIDTH } from "../isometric/types";
import { setLogData } from "../menu/menu";
import { getOriginY, isoToScreen } from "./math";
/**
 * Convierte coordenadas de pantalla (mouse x, y) a una lista de posibles coordenadas isométricas (x, y, z).
 * Itera a través de todos los niveles Z posibles y verifica qué tiles contienen el punto de la pantalla
 * dentro de su área proyectada.
 *
 * @param screenX - La coordenada X del mouse en la pantalla (canvas).
 * @param screenY - La coordenada Y del mouse en la pantalla (canvas).
 * @param maxZ - El nivel Z máximo a considerar (por defecto 5, como mencionaste).
 * @returns Un array de objetos { x, y, z } con las coordenadas isométricas de todos los tiles encontrados,
 * ordenados por nivel Z ascendente. El array puede estar vacío si no se encuentra ningún tile.
 */
export function screenToIsoTile_Gemini(
  screenX: number,
  screenY: number,
  maxZ: number = 5
): { x: number; y: number; z: number }[] {

  const validCandidates: { x: number; y: number; z: number }[] = [];

  const halfW = TILE_WIDTH / 2;
  const halfH = TILE_HEIGHT / 4; // Media altura de la proyección XY
  const LEVEL_HEIGHT_WITH_SCALE = LEVEL_HEIGHT * scale; // Altura real de un nivel en píxeles, escalada

  const centerX = screenX - isometricCanvas.width / 2;
  const centerY = screenY - getOriginY() - isometricCanvas.height / 2;;

  // Iteramos a través de los niveles Z, típicamente de 0 a maxZ para obtener la lista ordenada por Z.
  maxZ = 0
  for (let z = 0; z <= maxZ; z++) {
    // Para este nivel Z, ajustamos la coordenada Y de la pantalla como si el clic estuviera
    // a la altura del "suelo" de este nivel Z.
    // Pensamos en la coordenada Y de la pantalla menos la altura acumulada de los niveles Z inferiores.
    // En tu isoToScreen, restas z * LEVEL_HEIGHT * scale.
    // Para revertir, necesitaríamos SUMAR z * LEVEL_HEIGHT * scale a la coordenada Y "plana" (sin Z).
    // Sin embargo, la forma más robusta es trabajar desde la base proyectada del tile candidato
    // en este nivel Z y verificar si el clic cae dentro de su área.

    // Vamos a invertir la proyección para el NIVEL Z actual.
    // Consideramos la coordenada Y de la pantalla ajustada por la altura Z, pero esta vez
    // para encontrar el candidato ISO para este Z específico.
    // La fórmula de isoToScreen para screenY es: (baseY - camera.y) * scale + getOriginY() - z * LEVEL_HEIGHT * scale
    // screenY - getOriginY() = (baseY - camera.y) * scale - z * LEVEL_HEIGHT * scale
    // (screenY - getOriginY()) / scale = baseY - camera.y - z * LEVEL_HEIGHT
    // (screenY - getOriginY()) / scale + camera.y + z * LEVEL_HEIGHT = baseY

    // La base Y (antes de la proyección isotextura y de la cámara)
    const baseAdjustedY = centerY / scale + camera.y + (z * LEVEL_HEIGHT);

    // La base X (antes de la proyección isotextura y de la cámara)
    const baseAdjustedX = centerX / scale + camera.x;

    // Ahora convertimos estas coordenadas de base XY de nuevo a coordenadas isométricas X, Y de la cuadrícula
    // Usamos las fórmulas inversas de isoToScreen para la base XY
    // baseX = (x - y) * halfW  => baseX / halfW = x - y
    // baseY = (x + y) * halfH  => baseY / halfH = x + y
    // Sumando las ecuaciones: baseX/halfW + baseY/halfH = 2x => x = (baseX/halfW + baseY/halfH) / 2
    // Restando la primera de la segunda: baseY/halfH - baseX/halfW = 2y => y = (baseY/halfH - baseX/halfW) / 2

    const isoX = (baseAdjustedY / halfH + baseAdjustedX / halfW) / 2;
    const isoY = (baseAdjustedY / halfH - baseAdjustedX / halfW) / 2;

    // Redondeamos a las coordenadas de la cuadrícula más cercanas para obtener el candidato para este Z.
    const candidateIsoX = Math.round(isoX);
    const candidateIsoY = Math.round(isoY);

    // Ahora tenemos un candidato (candidateIsoX, candidateIsoY) para el nivel Z actual.
    // Necesitamos verificar si el punto original screenX, screenY *realmente*
    // cae dentro del área proyectada de este tile candidato en el nivel Z actual.

    // Proyectamos la esquina inferior del tile candidato de vuelta a la pantalla
    // Usamos la Z actual para la proyección
    const [projectedTileBaseScreenX, projectedTileBaseScreenY] = isoToScreen({
      x: candidateIsoX,
      y: candidateIsoY,
      z: z // Proyectamos en el nivel Z actual
    });

    // Calculamos las coordenadas relativas del clic del mouse respecto a la base proyectada del tile.
    const relativeMouseX = screenX - projectedTileBaseScreenX;
    const relativeMouseY = screenY - projectedTileBaseScreenY;

    // Verificamos si el punto relativo (relativeMouseX, relativeMouseY) cae dentro del área
    // visual del tile en la pantalla para este nivel Z.
    // El área visual es el diamante base más la "cara" vertical.

    const diamondWidth = TILE_WIDTH * scale;
    const diamondHeight = (TILE_HEIGHT / 2) * scale; // Altura del diamante base proyectado XY

    // Condición para estar dentro del diamante base (usando la fórmula |x|/a + |y|/b <= 1)
    const isInsideDiamondBase =
      Math.abs(relativeMouseX) / (diamondWidth / 2) +
      Math.abs(relativeMouseY) / (diamondHeight / 2) <= 1.05; // Añadimos una pequeña tolerancia

    // Condición para estar dentro de la altura vertical del nivel sobre el diamante base
    // relativeMouseY < 0  -> El clic está por encima de la base proyectada
    // relativeMouseY >= -LEVEL_HEIGHT_PX -> El clic está por encima o en el borde inferior de la cara vertical
    const isWithinVerticalFaceHeight = relativeMouseY < 0 && relativeMouseY >= -LEVEL_HEIGHT_WITH_SCALE;


    // Si el clic está dentro del área proyectada del tile en este nivel Z (el diamante base O la cara vertical),
    // agregamos este candidato a la lista.
    // La condición es: está dentro del diamante base O está dentro de la cara vertical directamente sobre el diamante base.
    // Nota: Podría ser que un clic en la cara vertical también caiga en el diamante base si el clic es muy bajo.
    // La condición más simple que cubre el área visual del cubo proyectado es:
    // El clic está dentro del diamante base O está por encima del diamante base Y dentro de la altura del nivel.

    // Una forma de verificar si el punto está dentro del "cubo" proyectado:
    // 1. Está dentro del diamante base.
    // 2. O está encima del diamante base Y dentro de la altura del nivel.

    // Esencialmente, verificamos si el punto cae en la región 2D que forma la proyección del cubo 3D en la pantalla
    // en el nivel Z actual.
    // La base de esa región es el diamante. La altura vertical es LEVEL_HEIGHT_PX.

    // Podemos simplificar la verificación. Proyectamos los 4 puntos superiores del cubo
    // y los 4 puntos inferiores (la base). Luego verificamos si el punto del mouse
    // está dentro del polígono 2D resultante. Eso es más complejo.

    // Una aproximación más simple y común es verificar si el punto cae en el "diamante"
    // proyectado para la base del tile, *teniendo en cuenta el desplazamiento vertical por Z*.
    // La función `screenToIsoCandidates` ya hace la inversión de la Y ajustada por Z.
    // Usemos la misma lógica de ajuste de Y para la verificación del diamante.

     // Recalculamos relativeMouseY pero usando la Y ajustada por Z en la inversión,
     // para verificar si cae en el diamante "desplazado".
     // No, eso no es correcto. El clic ocurre en una screenY fija.
     // La verificación del diamante debe ser contra la proyección del tile *en su Z real*.

     // Reutilizamos la lógica previa que parece ser la más estándar para esta verificación:
     // El clic debe caer dentro del diamante base O en la cara vertical.
     // La cara vertical está definida por la altura LEVEL_HEIGHT_PX por encima del diamante base.

     // Check if the click is within the projected diamond base or the vertical face above it.
     // The diamond base check is relative to the projected base point [projectedTileBaseScreenX, projectedTileBaseScreenY].
     // The vertical face check is also relative to this base point and extends upwards by LEVEL_HEIGHT_PX.

     // Is the click below the top of the vertical face? (screenY < projectedTileBaseScreenY - LEVEL_HEIGHT_PX) NO, Y es hacia abajo
     // Is the click above the bottom of the tile? (screenY > projectedTileBaseScreenY) NO

     // The relativeMouseY is positive if the click is below the base point, negative if above.
     // The base point is at screenY = projectedTileBaseScreenY.
     // The top of the tile is at screenY = projectedTileBaseScreenY - LEVEL_HEIGHT_PX.

     // Check if the click is vertically aligned with the tile's height at this Z:
     const isVerticallyAlignedWithTile = screenY <= projectedTileBaseScreenY && screenY >= projectedTileBaseScreenY - LEVEL_HEIGHT_WITH_SCALE;

     // And also check if the click is horizontally aligned with the tile's diamond width at the corresponding height slice.
     // This is the tricky part. The width of the projected shape varies with height.
     // At the base (relativeMouseY = 0), the width is diamondWidth. At the top (relativeMouseY = -LEVEL_HEIGHT_PX), the width is diamondWidth.
     // The shape is a projected rhombus.

     // A simpler, commonly used approximation: Check if the click is within the bounding box of the tile's projection OR within the diamond base.
     // Or, stick to the diamond base check relative to the screen Y adjusted for Z in the inversion?

     // Let's refine the check using the relative coordinates and the diamond shape at different heights.
     // The projected shape is a prism with a rhombus base.
     // The relative coordinates are (relativeMouseX, relativeMouseY).
     // The base of the rhombus is at relativeMouseY = 0. The top of the rhombus is at relativeMouseY = -LEVEL_HEIGHT_PX.
     // The width of the rhombus at relativeMouseY = y_rel is diamondWidth * (1 - |y_rel| / (LEVEL_HEIGHT_PX / 2)) if thinking of a double cone? No, it's a straight extrusion.

     // Let's go back to the simpler check based on the projected base and vertical height.
     // A click is "on" the tile at (candidateIsoX, candidateIsoY, z) if:
     // 1. The click is within the projected diamond BASE when projected at height z.
     // 2. OR the click is ABOVE the projected diamond BASE (relativeMouseY < 0) AND within the vertical height of the level (-LEVEL_HEIGHT_PX <= relativeMouseY < 0) AND is horizontally within the bounds of the vertical face.

     // The horizontal bound check for the vertical face is the same as the diamond base width at that relative height.
     // A point (relativeMouseX, relativeMouseY) is inside the projected cube if:
     // The point is within the horizontal bounds of the projected rhombus at height relativeMouseY.
     // The width of the projected shape at relativeMouseY is max_width * (1 - |relativeMouseY| / max_height) ? No.

     // Let's try the verification based on the inverse projection adjusted for Z, and then check the diamond.
     // This assumes the point (candidateIsoX, candidateIsoY) derived for this Z is the correct grid cell for this Z.
     // This is essentially what screenToIsoCandidates does, but we need to verify it geometrically.

     // Let's stick with the check from the previous function, as it's a common heuristic:
     // Is the click inside the diamond BASE (projected at Z=z)?
     // OR is it vertically aligned AND horizontally aligned with the tile's projection?

     // Reusing the check logic:
     const isInsideProjectedTileArea =
       isInsideDiamondBase || // Check if within the base diamond area
       (isVerticallyAlignedWithTile && // Check if vertically within the level's height
        Math.abs(relativeMouseX) / (diamondWidth / 2) <= 1.05); // Check if horizontally within the diamond's max width at this height (approximation)
        // This last part `Math.abs(relativeMouseX) / (diamondWidth / 2) <= 1.05` is a simplification.
        // A more accurate check would involve the width of the projected shape at the specific relativeMouseY.

     // Let's refine the check:
     // A point (x, y) relative to the base of the projected tile is inside the tile's projection if:
     // |x| / (diamondWidth/2) + |y| / (diamondHeight/2) <= 1  (Inside the diamond base)
     // OR
     // y < 0 AND y >= -LEVEL_HEIGHT_PX AND |x| / (diamondWidth/2) <= 1 (Inside the vertical face)

     const isInsideProjectedTile =
       (Math.abs(relativeMouseX) / (diamondWidth / 2) + Math.abs(relativeMouseY) / (diamondHeight / 2) <= 1.05) || // Inside base diamond
       (relativeMouseY < 0 && relativeMouseY >= -LEVEL_HEIGHT_WITH_SCALE && Math.abs(relativeMouseX) / (diamondWidth / 2) <= 1.05); // Inside vertical face (simplified horizontal check)


    // If the click is within the projected area of the tile candidate at this Z level, add it.
     if (isInsideProjectedTile) {
        validCandidates.push({ x: candidateIsoX, y: candidateIsoY, z: z });
     }
     // Return all candidates found, ordered by Z (because we iterated from 0 to maxZ).
     console.log(`--- Z: ${z} ---`);
     console.log(`screenX: ${screenX}, screenY: ${screenY}`);
     console.log(`centerX: ${centerX}, centerY: ${centerY}`);
     console.log(`camera.x: ${camera.x}, camera.y: ${camera.y}`); // Verifica estos valores!
     console.log(`scale: ${scale}`); // Verifica la escala actual
     console.log(`getOriginY(): ${getOriginY()}`); // ¡VERIFICA ESTE VALOR!
     console.log(`baseAdjustedX: ${baseAdjustedX}, baseAdjustedY: ${baseAdjustedY}`);
     console.log(`isoX raw: ${isoX}, isoY raw: ${isoY}`);
     console.log(`candidateIsoX: ${candidateIsoX}, candidateIsoY: ${candidateIsoY}`);
     console.log(`projectedTileBaseScreenX: ${projectedTileBaseScreenX}, projectedTileBaseScreenY: ${projectedTileBaseScreenY}`);
     console.log(`relativeMouseX: ${relativeMouseX}, relativeMouseY: ${relativeMouseY}`);
     console.log(`diamondWidth: ${diamondWidth}, diamondHeight: ${diamondHeight}, LEVEL_HEIGHT_PX: ${LEVEL_HEIGHT_WITH_SCALE}`);
     console.log(`isInsideProjectedTile: ${isInsideProjectedTile}`)
     console.log("ISO TO SCREEN")
     console.log(isoToScreen({ x: candidateIsoX, y: candidateIsoY, z: z }))
  }

  setLogData(validCandidates);

  return validCandidates;
}

// // Asegúrate de que las variables globales y funciones utilizadas estén accesibles:
// // - isometricCanvas
// // - camera
// // - scale
// // - getOriginY()
// // - TILE_WIDTH
// // - TILE_HEIGHT
// // - LEVEL_HEIGHT (usado para calcular LEVEL_HEIGHT_PX)
// // - isoToScreen (ya proporcionada)


// /**
//  * Convierte coordenadas de pantalla (mouse x, y) a coordenadas isométricas (x, y, z).
//  * Itera a través de posibles niveles Z y verifica qué tile contiene el punto de la pantalla.
//  *
//  * @param screenX - La coordenada X del mouse en la pantalla (canvas).
//  * @param screenY - La coordenada Y del mouse en la pantalla (canvas).
//  * @param maxZ - El nivel Z máximo a considerar (por defecto 5, como mencionaste).
//  * @returns Un objeto { x, y, z } con las coordenadas isométricas del tile, o null si no se encuentra ningún tile.
//  */
// export function screenToIsoTile_Gemini(
//     screenX: number,
//     screenY: number,
//     maxZ: number = 5
//   ): { x: number; y: number; z: number } | null {
  
//     // Obtener una lista de candidatos isométricos para la posición de la pantalla en diferentes niveles Z.
//     // No podemos confiar ciegamente en el resultado de screenToIsoCandidates, ya que la inversión
//     // no es perfecta sin considerar la forma del tile y la altura.
//     // Iteraremos a través de los niveles Z de mayor a menor, ya que los tiles superiores
//     // "tapan" a los inferiores en la vista isométrica.
//     for (let z = maxZ; z >= 0; z--) {
//       // Para un nivel Z dado, podemos obtener un candidato aproximado.
//       // Sin embargo, es más robusto verificar si el punto de la pantalla
//       // cae DENTRO del área proyectada de un tile en ese nivel Z.
  
//       // Vamos a invertir la proyección para el NIVEL Z actual.
//       // Consideramos la coordenada Y de la pantalla ajustada por la altura Z.
      
//       const halfW = TILE_WIDTH / 2;
//       const halfH = TILE_HEIGHT / 4; // Esta es la "media altura" de la proyección XY
//       const LEVEL_HEIGHT = TILE_HEIGHT / 2; // Altura real de un nivel en píxeles
  
//       const centerX = screenX - isometricCanvas.width / 2;
//       let adjustedY = screenY - getOriginY();
  
//       // Ajustamos la coordenada Y de la pantalla para el nivel Z actual
      
//       adjustedY += z * LEVEL_HEIGHT * scale;
  
//       // Convertimos las coordenadas de pantalla ajustadas de nuevo al sistema de base XY isométrico (antes de la proyección)
//       const baseAdjustedX = (centerX / scale) + camera.x;
//       const baseAdjustedY = (adjustedY / scale) + camera.y;
  
  
//       // Ahora convertimos estas coordenadas de base XY de nuevo a coordenadas isométricas X, Y de la cuadrícula
//       // Usamos las fórmulas inversas de isoToScreen para la base XY
//       const isoX = (baseAdjustedY / halfH + baseAdjustedX / halfW) / 2;
//       const isoY = (baseAdjustedY / halfH - baseAdjustedX / halfW) / 2;
  
//       // Redondeamos a las coordenadas de la cuadrícula más cercanas para obtener el candidato.
//       const candidateIsoX = Math.round(isoX);
//       const candidateIsoY = Math.round(isoY);
  
//       // Ahora tenemos un candidato (candidateIsoX, candidateIsoY, z).
//       // Necesitamos verificar si el punto original screenX, screenY *realmente*
//       // cae dentro del área proyectada de este tile candidato en el nivel Z actual.
  
//       // Proyectamos la esquina inferior del tile candidato de vuelta a la pantalla
//       const [projectedTileBaseScreenX, projectedTileBaseScreenY] = isoToScreen({
//         x: candidateIsoX,
//         y: candidateIsoY,
//         z: z
//       });
  
//       // Calculamos las coordenadas relativas del clic del mouse respecto a la base proyectada del tile.
//       const relativeMouseX = screenX - projectedTileBaseScreenX;
//       const relativeMouseY = screenY - projectedTileBaseScreenY;
  
//       // Ahora, necesitamos verificar si relativeMouseX, relativeMouseY cae dentro del "diamante"
//       // que representa la base del tile en la pantalla.
//       // Las esquinas del diamante respecto a projectedTileBaseScreenX, projectedTileBaseScreenY son:
//       // Top: (0, -TILE_HEIGHT/4 * scale)
//       // Bottom: (0, TILE_HEIGHT/4 * scale)
//       // Left: (-TILE_WIDTH/2 * scale, 0)
//       // Right: (TILE_WIDTH/2 * scale, 0)
  
//       // Las ecuaciones de las líneas que forman el diamante son:
//       // y = 0.5x + TILE_HEIGHT/4 * scale
//       // y = -0.5x + TILE_HEIGHT/4 * scale
//       // y = 0.5x - TILE_HEIGHT/4 * scale
//       // y = -0.5x - TILE_HEIGHT/4 * scale
  
//       // O, reorganizando para verificar si un punto (relativeMouseX, relativeMouseY) está dentro:
//       // relativeMouseY - 0.5 * relativeMouseX <= TILE_HEIGHT/4 * scale
//       // relativeMouseY + 0.5 * relativeMouseX <= TILE_HEIGHT/4 * scale
//       // relativeMouseY - 0.5 * relativeMouseX >= -TILE_HEIGHT/4 * scale  =>  0.5 * relativeMouseX - relativeMouseY <= TILE_HEIGHT/4 * scale
//       // relativeMouseY + 0.5 * relativeMouseX >= -TILE_HEIGHT/4 * scale  =>  -0.5 * relativeMouseX - relativeMouseY <= TILE_HEIGHT/4 * scale
  
//       // Simplificando y combinando (usando valores absolutos):
//       // |relativeMouseX / 2| + |relativeMouseY| <= TILE_HEIGHT/4 * scale  <-- Esto no es del todo correcto para un diamante
//       // La condición correcta para un diamante centrado en (0,0) con ancho W y alto H es:
//       // |x| / (W/2) + |y| / (H/2) <= 1
//       // En nuestro caso, W = TILE_WIDTH * scale y H = TILE_HEIGHT / 2 * scale (la altura del diamante base)
  
//       const diamondWidth = TILE_WIDTH * scale;
//       const diamondHeight = (TILE_HEIGHT / 2) * scale; // Altura del diamante base
  
//       const isInsideDiamond =
//         Math.abs(relativeMouseX) / (diamondWidth / 2) +
//         Math.abs(relativeMouseY) / (diamondHeight / 2) <= 1.05; // Añadimos una pequeña tolerancia
  
//       // Además del diamante base, necesitamos considerar la "cara" vertical del cubo isométrico.
//       // Esta cara tiene una altura de LEVEL_HEIGHT * scale.
//       // Verificamos si el clic está por encima de la base del diamante pero dentro de la altura del nivel.
//       const isAboveBase = relativeMouseY < 0; // En nuestro sistema, Y positivo es hacia abajo en la pantalla
//       const isWithinLevelHeight = relativeMouseY >= -(LEVEL_HEIGHT * scale);
  
  
//       // Si el clic está dentro del área proyectada del tile en este nivel Z (el diamante base o la cara vertical),
//       // hemos encontrado el tile correcto.
//        if (isInsideDiamond && isAboveBase && isWithinLevelHeight) {
//        //if (isInsideDiamond) { // Una verificación más simple si solo te interesa la base
//         setLogData({ x: candidateIsoX, y: candidateIsoY, z: z });
//         return { x: candidateIsoX, y: candidateIsoY, z: z };
//       }
//     }
  
//     // Si no se encontró ningún tile en ningún nivel Z, retornamos null.
//     return null;
//   }
  
//   // Asegúrate de que las variables globales y funciones utilizadas estén accesibles en el ámbito donde definas screenToIsoTile:
//   // - isometricCanvas
//   // - camera
//   // - scale
//   // - getOriginY()
//   // - TILE_WIDTH
//   // - TILE_HEIGHT
//   // - LEVEL_HEIGHT (aunque lo calculamos dentro, es bueno tenerlo definido consistentemente)
//   // - isoToScreen (ya proporcionada)