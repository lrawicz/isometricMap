import { camera } from "./isometric/singletons/camera";

export const isometricCanvas = document.getElementById("portCanvas") as HTMLCanvasElement;
export const isometricCtx = isometricCanvas.getContext("2d")!;

// Canvas de buffer para el mapa de tiles estático
export const mapBufferCanvas = document.createElement('canvas');
export const mapBufferCtx = mapBufferCanvas.getContext('2d')!;
const divisionPantalla = 1//12/16
function _configureCanvas(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, w: number, h: number) {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.scale(dpr, dpr);
}

/** Ajusta resolución interna y tamaño visual */
function resizeIsometricCanvas(canvas:HTMLCanvasElement, multW:number= 1,multH:number=1) {
    // 1. Calcula el tamaño deseado (ej. pantalla completa)
    const w = window.innerWidth * multW;
    const h = window.innerHeight * multH * divisionPantalla;

    // 2. Ajusta tamaño CSS (para que ocupe todo sin desbordar)
    canvas.style.width  = w + 'px';
    canvas.style.height = h + 'px';
    const ctx = canvas.getContext("2d");
    // 3. Ajusta resolución interna y re-escala el contexto
    if(ctx) {
        _configureCanvas(canvas, ctx, w, h);
    }
  }

export function resizeAllCanvas(){
    // Llamamos a la función que ahora usa la mitad de la altura.
    resizeIsometricCanvas(isometricCanvas);
    // El buffer debe tener el mismo tamaño lógico que el canvas principal
    // Usamos la misma altura (la mitad de la ventana) para el buffer para evitar distorsiones.
    _configureCanvas(mapBufferCanvas, mapBufferCtx, window.innerWidth, window.innerHeight * divisionPantalla);

    // Forzar un redibujado del mapa la próxima vez que se renderice
    camera.isCameraDirty = true;
  }
