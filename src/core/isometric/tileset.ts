import { LoaderSystem } from "../loader";
import { MovObjAdministrator } from "./MovingObjectAdministrator";

export function calcHypotenuse(width: number, height: number) {
  return Math.sqrt(width * width + height * height)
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

export async function loadTiles(): Promise<void> {
  const images = [
    { name: 'water', src: "images/tiles/agua-testing.png" },
    { name: 'ground', src: "images/tiles/suelo1.png" },
    { name: 'boat', src: "images/tiles/tronco.png" },
    { name: 'land', src: "images/tiles/land.png" },
    { name: 'boatNW', src: "images/objects/png/containernuevo03.png" },
    { name: 'boatSE', src: "images/objects/png/boat-SE.png" },
    { name: 'yatchNW', src: "images/objects/superLancha-NW.svg" },
    { name: 'yatchSE', src: "images/objects/superLancha-SE.svg" },
    { name: 'shipNW', src: "images/objects/ship-NW.svg" },
    { name: 'shipSE', src: "images/objects/ship-SE.svg" },
    { name: 'castleSE', src: "images/escenario/castle-SE.png" },
    { name: 'star', src: "images/icons/arrow_isometric.png" }
  ];

  const totalSteps = images.length + 1;
  let completed = 0;

  const updateProgress = () => {
    completed++;
    const percent = (completed / totalSteps) * 100;
    LoaderSystem.update(
      percent,
      `Cargando recursos (${completed}/${totalSteps})`,
      `Cargando: ${images[completed - 1]?.src.split('/').pop() || 'Sprite Sheets'}`
    );
  };

  LoaderSystem.update(0, 'Preparando carga de tiles...');

  await Promise.all(images.map(img => {
    return new Promise<void>((resolve) => {
      const image = new Image();
      image.src = img.src;
      image.onload = () => {
        tiles[img.name as keyof typeof tiles] = image;
        updateProgress();
        resolve();
      };
      image.onerror = () => {
        console.error(`Error cargando: ${img.src}`);
        updateProgress();
        resolve();
      };
    });
  }));

  LoaderSystem.update(95, 'Cargando sprite sheets...');
  await MovObjAdministrator.loadSpriteSheets();
  updateProgress();
}