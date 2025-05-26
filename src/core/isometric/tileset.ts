import { LoaderSystem } from "../loader";
import { MovObjAdministrator } from "./MovingObjectAdministrator";

export function calcHypotenuse(width: number, height: number) {
  return Math.sqrt(width * width + height * height)
}


export const tiles = {
  star: new Image(),
};

export async function loadTiles(): Promise<void> {
  const images = [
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