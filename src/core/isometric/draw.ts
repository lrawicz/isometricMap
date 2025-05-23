import { groundLevel, waterLevel } from "../../data/Zlevel";
import { getScaleToFit } from "../tools/math";
import { isometricCtx } from "../canvas";
import { scale } from "./camera"; // Importar scale global
import { tiles } from "./tileset"; // Asegúrate que TILE_HEIGHT_HALF_UNSCALED sea accesible o recalculado
import { Direction } from "./types";
import { isometricType, tileHeight, tileRealSize, tileWidth } from "./tileSize";
import { isoToScreen } from "../tools/isoToScreen";
import { MovingObject, SpriteJSONData } from "./MovingObjectAdministrator"; // Importar SpriteJSONData si Frame está allí, o Frame directamente
import { Frame } from "../../jsonData/interface"; // Importar Frame
import { tone } from "./sombreado";

export interface Size {
  /** Nº de losetas desde la popa hasta la proa                       */
  length: number;
  /** Nº de losetas de manga (babor‑estribor). Normalmente 1 ó 2      */
  width:   number;
  
}
export interface Position{
  x:number,
  y:number,
  z:number
}

// Constante para la proyección isométrica real, basada en `isometric_calculation.ts`
// TILE_HEIGHT_HALF = unidad_base * sin(30°) = 128 * 0.5 = 64
const TILE_HEIGHT_HALF_UNSCALED = 64;

export function drawObject(entity: MovingObject) {
    if (!entity.spriteJSON?.img) {
        // console.warn(`Objeto ${entity.id} sin spriteJSON.img`);
        return;
    }
    entity.position = {x:39,y:39,z:waterLevel}
    entity.size.length= 2
    entity.size.width= 2
    const spriteSheet = entity.spriteJSON.img;
    const orientation = entity.orientation;

    // 1. Coordenadas de pantalla para la loseta de anclaje (popa)
    // entity.position ya debe tener el Z visual correcto (ej. waterLevel + 1)
    // isoToScreen devuelve la punta superior del rombo de la loseta.
    let [anchorTileScreenX, anchorTileScreenY] = isoToScreen(entity.position);

    // El punto de anclaje del objeto en pantalla será el *centro* de la loseta de la popa.
    const objectAnchorScreenX = anchorTileScreenX; // La X de la punta superior del rombo es el centro X de la loseta
    const objectAnchorScreenY = anchorTileScreenY + (TILE_HEIGHT_HALF_UNSCALED * scale); // El centro Y de la loseta

    // 2. Seleccionar el frame del spritesheet y determinar si se necesita espejar
    let sourceFrameConfig: Frame | undefined;
    let needsFlip = false;

    if (entity.spriteJSON.oneSquare.NW && entity.spriteJSON.oneSquare.SE) {
        if (orientation === "NW") {
            sourceFrameConfig = entity.spriteJSON.oneSquare.NW[0];
        } else if (orientation === "NE") {
            sourceFrameConfig = entity.spriteJSON.oneSquare.NW[0]; // Usar frame NW
            needsFlip = true;                                  // Espejar para NE
        } else if (orientation === "SE") {
            sourceFrameConfig = entity.spriteJSON.oneSquare.SE[0];
        } else { // SW
            sourceFrameConfig = entity.spriteJSON.oneSquare.SE[0]; // Usar frame SE
            needsFlip = true;                                  // Espejar para SW
        }
    } else if (entity.spriteJSON.oneSquare.NW) { // Fallback si solo hay NW
        sourceFrameConfig = entity.spriteJSON.oneSquare.NW[0];
        if (orientation === "NE" || orientation === "SE") { // Ajustar según cómo sea el sprite
             needsFlip = true;
        }
    }

    if (!sourceFrameConfig) {
        console.warn(`No se encontró configuración de frame para objeto ${entity.id} con orientación ${orientation}`);
        return;
    }

    const sX = sourceFrameConfig.startX; // Coordenada X del frame en el spritesheet
    const sY = sourceFrameConfig.startY; // Coordenada Y del frame en el spritesheet
    const sW = sourceFrameConfig.width;  // Ancho original del frame en el spritesheet
    const sH = sourceFrameConfig.height; // Alto original del frame en el spritesheet

    // 3. Calcular dimensiones de dibujado (escaladas por el zoom global)
    // Asumimos que sW y sH ya representan el tamaño correcto del objeto para scale = 1
    const dW = sW * scale; // Ancho de dibujado en pantalla
    const dH = sH * scale; // Alto de dibujado en pantalla

    // 4. Calcular la posición de dibujado (esquina superior izquierda del sprite en el canvas)
    // spriteAnchorOffset es el punto (en coordenadas del frame original) que es la "popa"
    // y que debe alinearse con objectAnchorScreenX, objectAnchorScreenY.
    const spriteAnchorOffsetX = sourceFrameConfig.anchorOffset?.x ?? (sW / 2); // Default: centro X del sprite
    const spriteAnchorOffsetY = sourceFrameConfig.anchorOffset?.y ?? sH;     // Default: base central Y del sprite

    isometricCtx.save();
    // Mover el origen del canvas al punto de anclaje del objeto en pantalla (centro de la loseta de popa)
    isometricCtx.translate(objectAnchorScreenX, objectAnchorScreenY);
    if (needsFlip) {
        isometricCtx.scale(-1, 1); // Espejar horizontalmente alrededor del nuevo origen (eje Y del canvas)
    }

    // Dibujar el sprite. Su (spriteAnchorOffsetX, spriteAnchorOffsetY) * scale
    // debe coincidir con el nuevo origen (0,0) del canvas transformado.
    // Por lo tanto, la esquina superior izquierda del sprite se dibuja en:
    const finalDrawX = -(spriteAnchorOffsetX * scale);
    const finalDrawY = -(spriteAnchorOffsetY * scale);
    drawSquare(finalDrawX, finalDrawY)
    isometricCtx.drawImage(
        spriteSheet,
        sX, sY, sW, sH,         // Coordenadas y tamaño de la fuente (en el spritesheet)
        finalDrawX, finalDrawY, dW, dH // Coordenadas y tamaño del destino (en el canvas)
    );
    isometricCtx.restore();

    // Para depuración:
    // drawSquare(objectAnchorScreenX, objectAnchorScreenY, 5); // Dibuja en el centro de la loseta de anclaje
}

export function drawTile(position: { x: number; y: number; z: number },
  direction: Direction,
  tileNW: HTMLImageElement|null,
  tileSE: HTMLImageElement|null){
    if(tileNW ===null||tileSE===null) return null
    switch (isometricType){
      case "real":
        drawSprite1x1_real(position,direction,tileNW,tileSE)
        //drawIsoRealCube(position)
        break;
      case "videogame":
        drawSprite1x1_videogame(position,direction,tileNW,tileSE)
        break;

    }
}
export function drawSprite1x1_real(
  position: { x: number; y: number; z: number },
  direction: Direction,
  tileNW: HTMLImageElement|null,
  tileSE: HTMLImageElement|null
) {
  if(tileNW === null || tileSE === null) return null
  let [dx, dy] = isoToScreen(position); // <- usa proyección real
  const tile: HTMLImageElement =tileNW

  // En isometría real, todos los ejes tienen la misma escala, pero proyectados a 30°
  const boxW = tileRealSize(); // usamos una constante de unidad real
  const boxH =  tileRealSize();

  let factor = getScaleToFit(tile.width, tile.height, 
                            boxW* Math.sqrt(3),
                            boxH* Math.sqrt(3)
                          );
  
  let dW = tile.width * factor 
  let dH = tile.height * factor
  isometricCtx.drawImage(tile, dx, dy, dW, dH);
  let [x,y] = isoToScreen({x:position.x,y:position.y,z:waterLevel})
}




export function drawSprite1x1_videogame(
    position: { x: number; y: number; z: number },
    direction: Direction,
    tileNW: HTMLImageElement,
    tileSE: HTMLImageElement
  ) {
    const [sx, sy] = isoToScreen(position);
  
    // ¿hay que espejar?
    const flip  = ["NE", "SW"].includes(direction);
    const tile: HTMLImageElement =
      ["NE", "NW"].includes(direction) ? tileNW : tileSE;
  
    // Caja 2 : 1 (ya con escala global)
    const boxW = tileWidth();
    const boxH = tileHeight();
  
    // Escalamos la imagen para que encaje en la caja manteniendo proporción
    const factor = getScaleToFit(tile.width, tile.height, boxW, boxH);
    const dW = tile.width  * factor;
    const dH = tile.height * factor;
  
    // Posición destino (bottom‑center anclado al suelo)
    const dx = sx - dW / 2;
    const dy = sy - dH;
  
    isometricCtx.save();
  
    if (flip) {
      // Invertimos el eje X alrededor del centro de la loseta
      isometricCtx.translate(dx + dW / 2, 0); // trasladamos al centro
      isometricCtx.scale(-1, 1);              // espejado
      isometricCtx.translate(- (dx + dW / 2), 0); // volvemos
  
      isometricCtx.drawImage(tile, dx, dy, tileWidth(), tileHeight()*2);
    } else {
      isometricCtx.drawImage(tile, dx, dy, tileWidth(), tileHeight()*2);
    }
  
    isometricCtx.restore();
  }



// -----------------------------------------------------------
// vector unitario de avance por loseta según el rumbo
// -----------------------------------------------------------
const DIR_VEC: Record<Direction, { dx: number; dy: number }> = {
  NE: { dx:  1, dy: -1 },
  SE: { dx:  1, dy:  1 },
  SW: { dx: -1, dy:  1 },
  NW: { dx: -1, dy: -1 },
};

// -----------------------------------------------------------
// Dibuja un barco cuyo ancla es la POPA (bottom‑center del tile)
// -----------------------------------------------------------
export function drawBoat(
  position:   { x: number; y: number; z: number }, // loseta de la popa
  direction:  Direction,
  size:       Size,
  tileNW:     HTMLImageElement,
  tileSE:     HTMLImageElement
) {
  // position.x= 37
  // position.y= 37
  // size.length =4
  // size.width =3
  // direction = "NW"
  /* 1 — pantallazo de la POPA (ancla vertical) */
  const [sternX, sternY] = isoToScreen(position);

  //drawSquare(sternX, sternY)
  /* 2 — calculamos el CENTRO del footprint  ------------------------- */
  const v               = DIR_VEC[direction];               // vector avance
  const halfLen         = (size.length - 1) / 2;            // desplazamiento medio
  const halfWidth        = (size.width   - 1) / 2;

  // vector perpendicular para la manga (gira 90° => (dy,‑dx) )
  const p               = { dx: v.dy, dy: -v.dx };

  const centerTileX     = position.x + v.dx * halfLen + p.dx * halfWidth;
  const centerTileY     = position.y + v.dy * halfLen + p.dy * halfWidth;
  let [centerX]       = isoToScreen({ x: centerTileX, y: centerTileY, z: position.z });

  /* 3 — sprite, flip, caja destino ---------------------------------- */
  const flip = direction === "NE" || direction === "SW";
  const tile = direction === "NE" || direction === "NW" ? tileNW : tileSE;

  const { horz, vert } = footprintSpan(size, direction);      // igual que antes
  const boxW =  tileWidth() *horz;
  const boxH = tileHeight() * vert;

  const factor = getScaleToFit(tile.width, tile.height, boxW, boxH);
  let dW = tile.width  * factor;
  let dH = tile.height * factor;

  /* 4 — posición final:             *
   *     X centrado en centreX       *
   *     Y apoyado en sternY         */
  let dx = centerX //- dW / 2;
  let dy = sternY //+dH //- dH ;
  

  isometricCtx.save();
  if (flip) {
    isometricCtx.translate(dx + dW / 2, 0);
    isometricCtx.scale(-1, 1);
    isometricCtx.translate(-(dx + dW / 2), 0);
  }
  switch(size.length){
    case 1:
      dW = dW *3/4//*2/4
      dH = dH *3/4//*2/4
      dx = dx //-dH//* 3/2
      dy = dy //*3/2
      break;
    case 2:
      dx = dx + dW/4
      dy = dy + dH/4
      dW = dW *8/4//*2/4
      dH = dH *8/4//*2/4

      break
    case 3:
      dW = dW //*2/4
      dH = dH //*2/4
      dx = dx - dW*6/4
      dy = dy - dH
      isometricCtx.restore();
      if(false){

        const angle = (13 * Math.PI) / 180
        isometricCtx.translate(dx, dy);          // 1️⃣ movemos el ancla al (0,0)
        isometricCtx.rotate(angle);                 // 2️⃣ giramos todo
        isometricCtx.translate(-tile.width, -tile.height);    // 3️⃣ llevamos la imagen para que
        //    su ancla quede en (0,0)
        isometricCtx.drawImage(tile, 0,0,dW,dH);
      }
      
      // isometricCtx.translate(dx, dy);
      // isometricCtx.rotate(angle)
      // isometricCtx.drawImage(tile, - dW/2 , - dH/2 , dW, dH);

      break
    case 4:
      dW = dW *3/4
      dH = dH *3/4
      dx = dx + dW/4
      dy = dy + dH/4
      break
  }
  isometricCtx.drawImage(tile, dx , dy , dW, dH);
  isometricCtx.restore();
}


/**
 * Dado el tamaño real del casco (length × beam) y el rumbo,
 * devuelve cuántas losetas abarca el sprite en la pantalla:
 *   – `horz`: nº de losetas que ocupa a lo largo del eje X “isométrico”
 *   – `vert`: nº de losetas que ocupa a lo largo del eje Y “isométrico”
 *
 * Ejemplos:
 *   size = { length: 3, beam: 1 }
 *          dir  "NE" → { horz: 3, vert: 1 }
 *          dir  "SE" → { horz: 1, vert: 3 }
 *
 *   size = { length: 2, beam: 2 }
 *          dir  "NW" → { horz: 2, vert: 2 }  // cuadrado, se ve igual
 */
function footprintSpan(
  { length, width }: Size,
  dir: Direction
): { horz: number; vert: number } {

  // Para rumbos que “avanzan” hacia la derecha (NE/NW), la eslora
  // se proyecta sobre el eje X de la pantalla; la manga, sobre el Y.
  if (dir === "NE" || dir === "NW") {
    return { horz: length, vert: width };
  }

  // Para rumbos que avanzan hacia la izquierda (SE/SW) ocurre lo contrario:
  // la eslora se proyecta sobre el eje Y y la manga sobre el X.
  return { horz: width, vert: length };
}
export function drawSquare(x:number,y:number,size:number = 15){
  isometricCtx.fillStyle = "#FF0000";
  isometricCtx.fillRect (x,y, size, size)
}
export function drawCastle(){
  let size:{x:number,y:number}={
    x:6,
    y:6
  }
  let [x,y] = isoToScreen({x:0,y:0,z:groundLevel}) 
  let tile = tiles.castleSE
  const boxW = tileWidth()  *size.x;
  const boxH = tileHeight() *size.y;
  //const factor = getScaleToFit(tile.width, tile.height, boxW, boxH);
  isometricCtx.save();
  x = x-boxW/2
  y = y-boxH/2
  isometricCtx.drawImage(tile, x, y, boxW, boxH);
  isometricCtx.restore();
}

export function drawIsoRealCube(
  origin: { x: number; y: number; z: number },
) {
  const size = 1
  const ctx = isometricCtx
  const shades = { top: 0.15, left: -0.05, right: -0.15 }
  const baseColor= "#AACCCC"
   const colors = {
    top:   tone(baseColor, shades.top),
    left:  tone(baseColor, shades.left),
    right: tone(baseColor, shades.right),
  };
  //const colors = { top: "#d7d7d7", left: "#bababa", right: "#9e9e9e" }
  /* Utilidad interna: proyecta vértice isométrico → pantalla */
  const P = (o: { x: number; y: number; z: number }) => {
    const [sx, sy] = isoToScreen(o);           // ← ya incluye cámara/zoom
    return { x: sx, y: sy };
  };

  /* --- 1) Construimos los 8 vértices del cubo ------------------------ */
  const A = P({ x: origin.x,       y: origin.y,       z: origin.z       });
  const B = P({ x: origin.x+size,  y: origin.y,       z: origin.z       });
  const C = P({ x: origin.x+size,  y: origin.y+size,  z: origin.z       });
  const D = P({ x: origin.x,       y: origin.y+size,  z: origin.z       });
  const E = P({ x: origin.x,       y: origin.y,       z: origin.z+size });
  const F = P({ x: origin.x+size,  y: origin.y,       z: origin.z+size });
  const G = P({ x: origin.x+size,  y: origin.y+size,  z: origin.z+size });
  const H = P({ x: origin.x,       y: origin.y+size,  z: origin.z+size });

  ctx.lineWidth = 1;

  /* --- 2) Cara TOP (E-F-G-H) ---------------------------------------- */
  ctx.beginPath();
  ctx.moveTo(E.x, E.y);
  ctx.lineTo(F.x, F.y);
  ctx.lineTo(G.x, G.y);
  ctx.lineTo(H.x, H.y);
  ctx.closePath();
  ctx.fillStyle = colors.top;
  ctx.fill();
  ctx.stroke();

  /* --- 3) Cara LEFT (D-H-G-C) --------------------------------------- */
  ctx.beginPath();
  ctx.moveTo(D.x, D.y);
  ctx.lineTo(H.x, H.y);
  ctx.lineTo(G.x, G.y);
  ctx.lineTo(C.x, C.y);
  ctx.closePath();
  ctx.fillStyle = colors.left;
  ctx.fill();
  ctx.stroke();

  /* --- 4) Cara RIGHT (B-F-G-C) -------------------------------------- */
  ctx.beginPath();
  ctx.moveTo(B.x, B.y);
  ctx.lineTo(F.x, F.y);
  ctx.lineTo(G.x, G.y);
  ctx.lineTo(C.x, C.y);
  ctx.closePath();
  ctx.fillStyle = colors.right;
  ctx.fill();
  ctx.stroke();
}