
import { isometricCanvas } from "../canvas";
import { camera, scale } from "../isometric/camera";
import { levelHeight, tileHeight, tileWidth } from "../isometric/tileSize";

const raw_origenY = 200

export function getOriginY(){
  return 200
  //return raw_origenY + tileHeight + (tileHeight / 2) * scale;
}
/**
 * Convierte una posición de grilla isométrica (x, y, z) a píxeles de pantalla.
 * Si `size = 1` → mismo resultado de siempre (objeto ocupa toda la casilla).
 * Si `size < 1` → devuelve la esquina superior-izquierda del objeto
 *                 **centrado** dentro de la casilla.
 *
 *  ┌───────────────┐
 *  │ tile (1×1)    │  ←  resultado size = 1
 *  │   ┌───────┐   │
 *  │   │ 0.5×  │   │  ←  resultado size = 0.5
 *  │   └───────┘   │
 *  └───────────────┘
 */
export function isoToScreen_new(
  position: { x: number; y: number; z: number },
  size = 1                          // 1 = ocupa toda la casilla
): [number, number] {

  /* --- A · proyección isométrica clásica ------------------------------ */
  const baseX = (position.x - position.y) * tileWidth()  / 2;
  const baseY = (position.x + position.y) * tileHeight() / 2;

  /* --- B · convertir a píxeles de pantalla ---------------------------- */
  let screenX = (baseX - camera.x) * scale + isometricCanvas.width / 2;
  let screenY = (baseY - camera.y) * scale + getOriginY();

  /* --- C · alinear la esquina superior-izquierda del sprite completo -- */
  const fullW = tileWidth();        // ancho completo del tile
  const fullH = tileHeight() * 2;    // alto completo visual

  // Quitar la mitad para que (x,y) sea la esquina superior-izquierda
  screenX -= fullW / 2;
  screenY -= fullH + (tileHeight() / 2) * position.z * scale;

  /* --- D · centrar el sprite si size < 1 ------------------------------ */
  if (size !== 1) {
    const drawW = fullW * size;
    const drawH = fullH * size;

    const offsetX = (fullW - drawW) / 2;        // márgenes laterales iguales
    const offsetY = (fullH - drawH) / 2;        // margen superior e inferior

    screenX += offsetX;
    screenY += offsetY;
  }

  return [screenX, screenY];
}
export function isoToScreen_2(position:{x: number, y: number,z:number}): [number, number] {
    const baseX = (position.x - position.y) * tileWidth() ;
    const baseY = (position.x + position.y) * tileHeight() ;
    let screenX = (baseX - camera.x)* scale //considerar camara y escala
                    + isometricCanvas.width / 2; // centrado horizontal
    let screenY = (baseY - camera.y) * scale  + getOriginY();
    screenY = screenY - ((tileHeight() / 2)  * position.z) *scale 
    return [screenX, screenY];
  }

  export function isoToScreen(
    { x, y, z }: { x: number; y: number; z: number }
  ): [number, number] {
    /* 2 : 1 → media anchura / media altura para proyectar X‑Y */
    const halfW = tileWidth()  / 2;
    const halfH = tileHeight()/(2) ;
  
    const baseX = (x - y) * halfW;
    const baseY = (x + y) * halfH;
  
    /* Altura real de un nivel (la cara vertical del cubo)            *
     * Si tus sprites miden otra cosa, pon aquí la medida exacta.      */
    
  
    let screenX = (baseX - camera.x) + isometricCanvas.width / 2;
    let screenY = (baseY - camera.y) + getOriginY();
    screenY -= z * levelHeight();
  
    return [screenX, screenY];
  }
  export function screenToIsoCandidates(
    screenX: number,
    screenY: number,
    maxZ: number = 10
  ): { x: number; y: number; z: number }[] {
    const halfW = tileWidth() / 2;
    const halfH = tileHeight() / 4;
  
    const centerX = screenX - isometricCanvas.width / 2;
    const centerY = screenY - getOriginY();
  
    const candidates: { x: number; y: number; z: number }[] = [];
  
    for (let z = 0; z <= maxZ; z++) {
      const adjustedX = centerX / scale + camera.x;
      const adjustedY = (centerY + z * levelHeight()) / scale + camera.y;
  
      const isoX = (adjustedY / halfH + adjustedX / halfW) / 2;
      const isoY = (adjustedY / halfH - adjustedX / halfW) / 2;
  
      candidates.push({
        x: Math.round(isoX),
        y: Math.round(isoY),
        z,
      });
    }
  
    return candidates;
  }

/**
 * Convierte coordenadas de pantalla ↦ coordenadas isométricas.
 * @param screenX  Posición X del mouse (clientX o similar)
 * @param screenY  Posición Y del mouse (clientY o similar)
 * @param z        Nivel vertical que quieres probar (1 = piso, 2-n = pilas)
 * @returns        Coordenadas { x, y, z } en el grid isométrico
 */
export function screenToIso_v4(
  screenX: number,
  screenY: number,
  z: number = 1
): { x: number; y: number; z: number } {
  // 1) Quitar escalado, cámara y origen para obtener “mundo 2-D”
  const worldX =
    (screenX - isometricCanvas.width / 2) / scale + camera.x; // mismo signo que en isoToScreen
  const worldY =
    (screenY - getOriginY()) / scale +
    camera.y +
    (tileHeight() / 2) * z; // ↞ deshacemos el “restar altura”

  // 2) Resolver el sistema:
  //      worldX = (x - y) * (tileW/2)
  //      worldY = (x + y) * (tileH/2)
  const halfW = tileWidth() / 2;
  const halfH = tileHeight() / 2;

  const isoX = 0.5 * (worldX / halfW + worldY / halfH);
  const isoY = 0.5 * (worldY / halfH - worldX / halfW);

  // 3) Redondea al entero inferior para seleccionar la baldosa
  return {
    x: Math.floor(isoX),
    y: Math.floor(isoY),
    z,
  };
}
export function screenToIsoWithZ(
  screenX: number,
  screenY: number,
  maxZ: number = 5 // profundidad máxima a revisar
): { x: number; y: number; z: number } | null {
  const scaledTileWidth = tileWidth() ;
  const scaledTileHeight = tileHeight() * 2 ;

  // Paso 1: obtener una posición base x,y suponiendo z = 0
  const centerX = screenX - isometricCanvas.width / 2 + camera.x * scale;
  const centerY = screenY - getOriginY() + camera.y * scale;

  const worldX = centerX / scale;
  const worldY = centerY / scale;

  const isoX = (worldY / tileHeight() + worldX / tileWidth()) / 2;
  const isoY = (worldY / tileHeight() - worldX / tileWidth()) / 2;

  const baseX = Math.floor(isoX);
  const baseY = Math.floor(isoY);
  console.log(baseX,baseY)
  // Paso 2: verificar desde el z más alto hacia abajo
  for (let z = maxZ; z >= 0; z--) {
    const [tileScreenX, tileScreenY] = isoToScreen({ x: baseX, y: baseY, z });

    const drawX = tileScreenX;
    const drawY = tileScreenY;

    const drawW = scaledTileWidth;
    const drawH = scaledTileHeight;

    if (
      screenX >= drawX &&
      screenX <= drawX + drawW &&
      screenY >= drawY &&
      screenY <= drawY + drawH
    ) {
      return { x: baseX, y: baseY, z };
    }
  }

  return null; // No tile visualmente tocado
}

//////////
  export function getIsoCandidatesFromClick(
    mouseX: number,
    mouseY: number,
    zMin = 1,
    zMax = 10
  ): { x: number; y: number; z: number }[] {
    //let screenX = (baseX - camera.x)* scale + canvas.width / 2;
    let x1 = (mouseX - isometricCanvas.width / 2)/scale+ camera.x
    console.log(x1)


    const centerX = isometricCanvas.width / 2;
    const originY = getOriginY(); // tu origen visual para isoToScreen
    //console.log(mouseX)
    const worldX = (mouseX - centerX) / scale + camera.x;
    //console.log(worldX)
    // Este punto cambia según la altura Z
    const candidates: { x: number; y: number; z: number }[] = [];
  
    for (let z = zMin; z <= zMax; z++) {
      const adjustedOriginY = originY - (tileHeight() / 2) * z;
      const worldY = (mouseY - adjustedOriginY) / scale + camera.y;
  
      const halfW = tileWidth() / 2;
      const halfH = tileHeight() / 2;
  
      const x = (worldY / halfH + worldX / halfW) / 2;
      const y = (worldY / halfH - worldX / halfW) / 2;
  
      candidates.push({
        x: Math.floor(x),
        y: Math.floor(y),
        z
      });
    }
    //console.log(candidates)
    return candidates;
  }
  export function screenToIso(
    screenX: number,
    screenY: number
  ): { x: number; y: number } {
    let result01:any=[];
    [1,2,3,4,5,6].map(z=>{
      screenY= screenY + ((tileHeight()/2 * z))
      //screenY = (baseY - camera.y) * scale  + getOriginY();
      let baseY= ((screenY-getOriginY())/scale) + camera.y
      baseY = (baseY / tileHeight()/2) // = position.x + position.y
      //const baseY = (position.x + position.y) * TILE_HEIGHT/2 ;

    })





    const scaledTileWidth = tileWidth();
    const scaledTileHeight = tileHeight() * 2 ;
  
    const offsetX = screenX + scaledTileWidth / 2 - isometricCanvas.width / 2;
    const offsetY = screenY + scaledTileHeight - getOriginY();
  
    const worldX = offsetX / scale + camera.x;
    const worldY = offsetY / scale + camera.y;
  
    const isoX = (worldY / tileHeight() + worldX / tileWidth()) / 2;
    const isoY = (worldY / tileHeight() - worldX / tileWidth()) / 2;
    let result = {
      x: Math.floor(isoX),
      y: Math.floor(isoY),
    };
    console.log(result)
    return result
  }
  export function screenToIso_3(
    mouseX: number,
    mouseY: number
  ): { x: number; y: number } {
    const tileW = tileWidth();
    const tileH = tileHeight();
  
    const centerX = isometricCanvas.width / 2;
    const centerY = getOriginY();
  
    // 1. Remover cámara y escala
    const worldX = (mouseX - centerX) / scale + camera.x;
    const worldY = (mouseY - centerY) / scale + camera.y;
  
    // 2. Invertir fórmula de isoToScreen
    const isoX = (worldY / (tileH / 2) + worldX / (tileW / 2)) / 2;
    const isoY = (worldY / (tileH / 2) - worldX / (tileW / 2)) / 2;
    let result = {
      x: Math.floor(isoX),
      y: Math.floor(isoY)
    }
    console.log(result.y)
    return result
  }
export function screenToIso_old(
    mouseX: number,
    mouseY: number,
  ): { x: number; y: number } {
    //console.log(mouseX,mouseY)
    const centerX = isometricCanvas.width / 2;
    const centerY = getOriginY();
  
    // Coordenadas relativas a la cámara y centrado
    const worldX = (mouseX - centerX) / scale + camera.x;
    const worldY = (mouseY - centerY) / scale + camera.y;
    console.log(`mouseY:${mouseY} `)
    console.log(`worldY:${worldY} `)
    console.log(mouseY,centerY,worldY)
    //console.log(worldX,worldY)
    // Inversa de isoToScreen
    const isoX = Math.floor((worldY / tileHeight() + worldX / tileWidth()));
    const isoY = Math.floor((worldY / tileHeight() - worldX / tileWidth()));
    console.log(`isoY:${(worldY / tileHeight() - worldX / tileWidth())} `)
  
    return { x: Math.floor(isoX ), y: Math.floor(isoY / 2) };
  }
  export function screenToIso_2(
    screenX: number,
    screenY: number,
  ): { x: number; y: number } {
    // 📍 nuevo origen visual: donde se dibuja la casilla (0,0)
    const originScreenX = isometricCanvas.width / 2 - camera.x * tileWidth() * scale;
    const originScreenY = getOriginY() - camera.y * tileHeight() * scale;
  
    // Convertir pixel screen a posición relativa al origen visual
    const relX = (screenX - originScreenX) / (tileWidth() * scale);
    const relY = (screenY - originScreenY) / (tileHeight() * scale);
  
    // Inversa de proyección isométrica
    const isoX = Math.floor((relY + relX) / 2);
    const isoY = Math.floor((relY - relX) / 2);
  
    return { x: isoX, y: isoY };
  }
export function detectTileLevel(
    screenX: number,
    screenY: number,
    x: number,
    y: number,
    maxLevel: number
  ): number | null {
    for (let level = maxLevel; level >= 0; level--) {
      const [sx, sy] = isoToScreen({ x, y,z:0 });
  
      const drawX = sx - (tileWidth() / 2) * scale;
      const drawY = sy - tileHeight() * scale - (tileHeight() / 2) * level;
  
      const drawW = tileWidth() * scale;
      const drawH = tileHeight() * 2 * scale;
  
      if (
        screenX >= drawX &&
        screenX <= drawX + drawW &&
        screenY >= drawY &&
        screenY <= drawY + drawH
      ) {
        return level;
      }
    }
  
    return null; // No nivel detectado visualmente
  }
export function getOccupiedTiles(
    position: { x: number, y: number },
    size: { width: number, height: number },
    orientation: "northeast" | "nortwest" | "southeast" | "southwest"
  ): { x: number, y: number }[] {
    const tiles: { x: number, y: number }[] = [];
  
    let dx = 0;
    let dy = 0;
  
    switch (orientation) {
      case "northeast": dx = 0; dy = -1; break;
      case "nortwest": dx = 0; dy = 1; break;
      case "southeast":  dx = 1; dy = 0; break;
      case "southwest":  dx = -1; dy = 0; break;
    }
  
    const length = size.height;
    for (let i = 0; i < length; i++) {
      tiles.push({ x: position.x + dx * i, y: position.y + dy * i });
    }
  
    return tiles;
  }


export function getScaledSizeInPixels(
    size: { width: number, height: number },
    orientation: "north" | "south" | "east" | "west"
): { width: number; height: number } {
    if (orientation === "north" || orientation === "south") {
      return {
        width: tileWidth(),
        height: tileHeight() * size.height
      };
    } else {
      return {
        width: tileWidth() * size.width,
        height: tileHeight() * 2 // mantén algo visual vertical para que el barco no se "aplane"
      };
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
  
  