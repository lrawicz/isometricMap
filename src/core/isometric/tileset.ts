import { MovObjAdministrator } from "./MovingObjectAdministrator";

export function calcHypotenuse(width:number,height:number){
  return Math.sqrt(width*width+height*height)
}


export const tiles = {
    water: new Image(),
    ground: new Image(),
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
export  async function loadTiles(): Promise<null> {
    tiles.water.src = "images/tiles/agua-testing.png";
    tiles.ground.src = "images/tiles/suelo1.png";
    tiles.boat.src = "images/tiles/tronco.png";
    tiles.land.src = "images/tiles/land.png";
    tiles.boatNW.src = "images/objects/png/containernuevo03.png"; // aca
    tiles.boatSE.src = "images/objects/png/boat-SE.png";
    tiles.yatchNW.src = "images/objects/superLancha-NW.svg";
    tiles.yatchSE.src = "images/objects/superLancha-SE.svg";
    tiles.shipNW.src = "images/objects/ship-NW.svg";
    tiles.shipSE.src = "images/objects/ship-SE.svg";
    tiles.castleSE.src = "images/escenario/castle-SE.png";
    tiles.star.src = "images/icons/arrow_isometric.png";
    await MovObjAdministrator.loadSpriteSheets()
    await Promise.all(Object.values(tiles).map(img => new Promise(res => img.onload = res)))
    return null
  }