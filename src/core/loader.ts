import { ObjAdministrator } from "./isometric/singletons/objectAdministrator";

export class LoaderSystem {
  private static loader: HTMLElement | null;
  private static progressBar: HTMLProgressElement | null;
  private static percentageText: HTMLElement | null;
  private static messageText: HTMLElement | null;
  private static detailsText: HTMLElement | null;

  static initialize() {
    this.loader = document.getElementById('loader');
    this.progressBar = document.getElementById('loader-progress') as HTMLProgressElement;
    this.percentageText = document.getElementById('loader-percentage');
    this.messageText = document.getElementById('loader-text');
    this.detailsText = document.getElementById('loader-details');
  }

  static show(initialMessage: string = 'Cargando...'): void {
    if (this.loader) {
      this.loader.style.display = 'flex';
      this.loader.style.opacity = '1';
      this.update(0, initialMessage);
    }
  }

  static hide(): void {
    if (this.loader) {
      this.loader.style.opacity = '0';
      setTimeout(() => {
        if (this.loader) this.loader.style.display = 'none';
      }, 500);
    }
  }

  static update(
    percent: number,
    message?: string,
    details?: string
  ): void {
    const clampedPercent = Math.max(0, Math.min(100, Math.round(percent)));
    
    if (this.progressBar) this.progressBar.value = clampedPercent;
    if (this.percentageText) this.percentageText.textContent = `${clampedPercent}%`;
    if (message && this.messageText) this.messageText.textContent = message;
    if (details && this.detailsText) this.detailsText.textContent = details;
  }

  static   async loadingAssets(): Promise<void> {
    const images: any[] = [];
    let completed = 0;
    const totalSteps = images.length + 1;
    const updateProgress = () => {
      completed++;
      const percent = (completed / totalSteps) * 100;
      LoaderSystem.update(
        percent,
        `Cargando recursos (${completed}/${totalSteps})`,
        `Cargando: ${images[completed - 1]?.src.split('/').pop() || 'Sprite Sheets'}`
      );
    };
  
    LoaderSystem.update(95, 'Cargando spritesheets...');
    await ObjAdministrator.loadSpriteSheets();
    updateProgress();
  }
}


LoaderSystem.initialize();