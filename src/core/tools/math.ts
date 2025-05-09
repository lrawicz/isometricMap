export function getOriginY(){
  return 200
  //return raw_origenY + tileHeight + (tileHeight / 2) * scale;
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
  
  