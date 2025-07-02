/**
 * Aclara u oscurece un color hexadecimal.
 * @param color El color base en formato #RRGGBB.
 * @param percent Un número positivo para aclarar (ej. 20) o negativo para oscurecer (ej. -20).
 * @returns El nuevo color en formato #RRGGBB.
 */
export function shadeColor(color: string, percent: number): string {
    let R = parseInt(color.substring(1, 3), 16);
    let G = parseInt(color.substring(3, 5), 16);
    let B = parseInt(color.substring(5, 7), 16);

    R = Math.round(R * (100 + percent) / 100);
    G = Math.round(G * (100 + percent) / 100);
    B = Math.round(B * (100 + percent) / 100);

    R = (R < 255) ? R : 255;
    G = (G < 255) ? G : 255;
    B = (B < 255) ? B : 255;

    const RR = ((R.toString(16).length === 1) ? "0" + R.toString(16) : R.toString(16));
    const GG = ((G.toString(16).length === 1) ? "0" + G.toString(16) : G.toString(16));
    const BB = ((B.toString(16).length === 1) ? "0" + B.toString(16) : B.toString(16));

    return "#" + RR + GG + BB;
}
export function recolorImage(img: HTMLImageElement, paletteMap: Record<string, [number, number, number, number]>): HTMLCanvasElement {
    const offCanvas = document.createElement('canvas');
    const ctx = offCanvas.getContext('2d')!;
    offCanvas.width = img.width;
    offCanvas.height = img.height;
  
    ctx.drawImage(img, 0, 0);
    const imageData = ctx.getImageData(0, 0, img.width, img.height);
    const data = imageData.data;
  
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i+1], b = data[i+2], a = data[i+3];
      const key = `${r},${g},${b},${a}`;
      if (paletteMap[key]) {
        [data[i], data[i+1], data[i+2], data[i+3]] = paletteMap[key];
      }
    }
  
    ctx.putImageData(imageData, 0, 0);
    return offCanvas;
  }