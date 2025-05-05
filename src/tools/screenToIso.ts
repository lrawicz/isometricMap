import { camera, scale } from "../core/camera";
import { isometricCanvas } from "../core/canvas";
import { drawSquare } from "../core/draw";
import { LEVEL_HEIGHT, TILE_HEIGHT, TILE_WIDTH } from "../core/types";
import { setLogData } from "../menuInfo/menu";
import { getOriginY } from "./math";

export function screenToIso(screenX:number,screenY:number){
    let baseX = (screenX -( isometricCanvas.width / 2))/scale + camera.x
    const halfW = TILE_WIDTH  / 2;
    let result = baseX/halfW 
    setLogData({log:result})
    return result
}
export function screenToIso2(x_screen:number,y_screen:number){
    let x_pos = (x_screen+camera.x)/(TILE_WIDTH*scale)
    let y_pos = (y_screen+camera.y)/(TILE_HEIGHT*scale)
    let x_grid = x_pos - y_pos
    let y_grid = x_pos + y_pos
    let result = {x:x_grid,y:y_grid}
    setLogData({coordinates:result})
    return result
}

/**
 *  Devuelve TODAS las losetas que podrían encontrarse bajo el cursor, para z ∈ [0,maxZ]
 *  – mouseX, mouseY  : coordenadas de pantalla (p. ej. event.clientX / Y)
 *  – camera          : { x:number, y:number }  // desplazamiento isométrico que ya manejás
 *  – scale           : multiplicador global
 *  – tileSize        : { w:number, h:number }  // el PNG base – sin escala – de una loseta 2:1
 *  – originY         : función o valor que alinea la capa z 0 con la pantalla (igual que en isoToScreen)
 *  – maxZ            : altura máxima del mapa (default 5)
 */
export function screenToIso_byChatGPT(
    mouseX: number,
    mouseY: number,
    maxZ   = 5
  ): { x:number; y:number; z:number }[] {
  
    const halfW = TILE_WIDTH ;   // ancho medio, sin escala
    const halfH = TILE_HEIGHT / 4;   // alto medio, sin escala
  
    // re‑centramos X igual que hiciste al dibujar
    const centeredX = (mouseX - window.innerWidth / 2) / scale + camera.x;
    const results: {x:number; y:number; z:number}[] = [];

    for (let z = 0; z <= maxZ; z++) {
      // des‑proyectamos Y teniendo en cuenta la elevación
      const adjustedY =
        (mouseY - getOriginY() + z * LEVEL_HEIGHT * scale) / scale + camera.y;
  
      // resolvemos el sistema:
      //   baseX = (x - y) * halfW
      //   baseY = (x + y) * halfH
      //
      const xFloat = (adjustedY / halfH + centeredX / halfW) / 2;
      const yFloat = (adjustedY / halfH - centeredX / halfW) / 2;
  
      // Nos quedamos con el cuadrado “entero” que pisamos
      const x = Math.floor(xFloat + 0.5);  // redondeo a loseta más cercana
      const y = Math.floor(yFloat + 0.5);
  
      results.push({ x, y, z });
    }
    setLogData(results)
    
    return results;
  }