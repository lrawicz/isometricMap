export function calcHypotenuse(width:number,height:number){
  return Math.sqrt(width*width+height*height)
}


export const tiles = {
    water: new Image(),
    dock: new Image(),
    boat: new Image(),
    land: new Image(),
    boatNW: new Image(),
    boatSE: new Image(),
    yatchNW: new Image(),
    yatchSE: new Image(),
    shipNW: new Image(),
    shipSE: new Image(),
    castleSE: new Image(),
    star: new Image(),
  };
export function loadTiles(): Promise<void> {
    tiles.water.src = "public/tiles/waterCube.png";
    tiles.dock.src = "public/tiles/landCube.png";
    tiles.boat.src = "public/tiles/tronco.png";
    tiles.land.src = "public/tiles/land.png";
    tiles.boatNW.src = "public/objects/png/boat-NW.png";
    tiles.boatSE.src = "public/objects/png/boat-SE.png";
    tiles.yatchNW.src = "public/objects/superLancha-NW.svg";
    tiles.yatchSE.src = "public/objects/superLancha-SE.svg";
    tiles.shipNW.src = "public/objects/ship-NW.svg";
    tiles.shipSE.src = "public/objects/ship-SE.svg";
    tiles.castleSE.src = "public/escenario/castle-SE.png";
    tiles.star.src = "public/icons/arrow.png";
  
    return Promise.all(Object.values(tiles).map(img => new Promise(res => img.onload = res))).then(() => {});
  }