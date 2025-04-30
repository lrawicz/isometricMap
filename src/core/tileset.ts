export let tileSize:{width:number,height:number,hipotenusa:number} = {
    width:32,
    height:16,
    hipotenusa:Math.sqrt(16*16+16*16)}
export const tiles = {
    water: new Image(),
    dock: new Image(),
    boat: new Image(),
    land: new Image()
  };
export function loadTiles(): Promise<void> {
    tiles.water.src = "public/tiles/water.png";
    tiles.dock.src = "public/tiles/dock.png";
    tiles.boat.src = "public/tiles/boat.png";
    tiles.land.src = "public/tiles/land.png";
  
    return Promise.all(Object.values(tiles).map(img => new Promise(res => img.onload = res))).then(() => {});
  }