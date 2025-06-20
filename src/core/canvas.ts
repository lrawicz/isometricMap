import { setCameraDirty } from "./isometric/camera";

export const isometricCanvas = document.getElementById("portCanvas") as HTMLCanvasElement;
export const isometricCtx = isometricCanvas.getContext("2d")!;

export const menuCanvas = document.getElementById("menuCanvas") as HTMLCanvasElement;
export const menuCtx = menuCanvas.getContext("2d")!;

// Canvas de buffer para el mapa de tiles estático
export const mapBufferCanvas = document.createElement('canvas');
export const mapBufferCtx = mapBufferCanvas.getContext('2d')!;

/** Ajusta resolución interna y tamaño visual */
function resizeIsometricCanvas(canvas:HTMLCanvasElement, multW:number= 1,multH:number=1) {
    // 1. Calcula el tamaño deseado (ej. pantalla completa)
    const w = window.innerWidth * multW;
    const h = window.innerHeight * multH

    // 2. Ajusta resolución interna teniendo en cuenta la densidad de píxeles
    const dpr = window.devicePixelRatio || 1;
    canvas.width  = w * dpr;
    canvas.height = h * dpr;

    // 3. Ajusta tamaño CSS (para que ocupe todo sin desbordar)
    canvas.style.width  = w + 'px';
    canvas.style.height = h + 'px';
    const ctx = canvas.getContext("2d")
    // 4. Re-escala el contexto para que las coordenadas sigan en px lógicos
    if(ctx !==null) ctx.scale(dpr, dpr);
    
  }

export function resizeAllCanvas(){
    resizeIsometricCanvas(isometricCanvas)

    // Asegurarse de que el buffer tenga el mismo tamaño que el canvas isométrico
    const dpr = window.devicePixelRatio || 1;
    mapBufferCanvas.width = isometricCanvas.width;
    mapBufferCanvas.height = isometricCanvas.height;
    mapBufferCtx.scale(dpr, dpr);

    resizeIsometricCanvas(menuCanvas,0.1,0.1)

    // Forzar un redibujado del mapa la próxima vez que se renderice
    // (Importaremos setCameraDirty en el siguiente paso)
    setCameraDirty();
  }
