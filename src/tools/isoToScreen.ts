export function isoToScreen(position:{x: number, y: number},tileProps:{width:number,height:number},camera:{x:number,y:number},scale:number,canvas:any): [number, number] {
    //const screenX = (x - y) * tileWidth / 2 + canvas.width / 2;
    //const screenY = (x + y) * tileHeight / 2 +100;
    const baseX = (position.x - position.y) * tileProps.width / 2;
    const baseY = (position.x + position.y) * tileProps.height / 2;
    const screenX = (baseX - camera.x) * scale + canvas.width / 2;
    const screenY = (baseY - camera.y) * scale  + 200;
    return [screenX, screenY];
  }