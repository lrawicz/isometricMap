import { mapAdministrator } from "../../core/isometric/singletons/mapAdministrator";
import "./metaMapa.css";
import metaMapaHTML from './metaMapa.html?raw'
interface MapRegion {
  id: string;
  mapId: string;
  points: string;
  title: string;
}

class metaMapa {
  private mapContainer: HTMLElement | null;
  private mapWrapper: HTMLElement | null;
  private mapImage: HTMLImageElement | null;
  private svgOverlay: SVGSVGElement | null;
  private mapOverlay: HTMLElement;
  private expanded: boolean = false;
  private closeButton: HTMLElement;
  private debugEnabled: boolean = false;
  private mapOver: HTMLElement | null;

  // Polígonos reales. Se puede mejorar para obtener de un JSON o similar.
  private regions: MapRegion[] = [
    {
      id: 'region-containers',
      mapId: 'containers',
      points: '670,235 737,197 910,295 845,340',
      title: 'Contenedores'
    },
    {
      id: 'region-carbon',
      mapId: 'carbon',
      points: '208,430 290,385 525,520 435,570',
      title: 'Carbón'
    },
    {
      id: 'region-boats01',
      mapId: 'boats01',
      points: `${625+400},${470-210} 
                ${935+400},${640-210}
                ${690},${770} 
                ${400},${610} 
               `,
      title: 'Botes 1'
    },
    {
      id: 'region-wood',
      mapId: 'wood',
      points: `
              ${900+25},${180+28} 
              ${990},${238} 
              ${910+10},${295-10}
              ${840},${235} 
              ${840+30},${235-18} 
              ${840+30+20},${235-2} 
              `,
      title: 'Madera'
    },
    {
      id: 'region-house',
      mapId: 'casita',
      points: '860,65 920,15 980,50 920,100',
      title: 'Casita'
    },
    {
      id: 'region-parking',
      mapId: 'parking',
      points: `${960-60},${145+37} 
              ${960+28-60}, ${145+20+37} 
              ${960-60},${145+20*2+37} 
              ${960-28-60},${145+20+37}`,
      title: 'parking'
    },
  ];

  constructor() {
    this.verifyOrCreateElements(); // No entiendo la necesidad de esta funcion
    this.mapContainer = document.getElementById('metaMapa-map-container');
    this.mapWrapper = document.getElementById('metaMapa-map-wrapper');
    this.mapImage = document.getElementById('metaMapa-map-image') as HTMLImageElement;
    this.svgOverlay = document.getElementById('metaMapa-map-svg') as unknown as SVGSVGElement;
    this.mapOver = document.getElementById('metaMapa-map-over');

    this.mapOverlay = document.createElement('div');
    this.mapOverlay.className = 'map-overlay';
    document.body.appendChild(this.mapOverlay);

    this.closeButton = document.createElement('div');
    this.closeButton.className = 'close-button';
    this.closeButton.innerHTML = '✕';
    this.mapWrapper?.appendChild(this.closeButton);

    this.initRegions();
    this.setupEventListeners();
    this.addStyles();
  }

  private verifyOrCreateElements(): void {
    if (!document.getElementById('metaMapa-map-container')) {
      const mapContainer = document.createElement('div');
      mapContainer.id = 'metaMapa-map-container';
      mapContainer.className = 'metaMapa-map-container';

      const mapWrapper = document.createElement('div');
      mapWrapper.id = 'metaMapa-map-wrapper';
      mapWrapper.className = 'metaMapa-map-wrapper';
      mapWrapper.style.position = 'relative';
      // Usa aspect-ratio para mantener proporción en base las dimensiones de la imagen
      mapWrapper.style.aspectRatio = '1366/768';
      mapWrapper.style.width = '200px';
      mapWrapper.style.maxWidth = '100vw';

      const mapImage = document.createElement('img');
      mapImage.id = 'metaMapa-map-image';
      mapImage.src = 'puerto.jpg';
      mapImage.alt = 'Mapa del Puerto';
      mapImage.style.width = '100%';
      mapImage.style.height = '100%';
      mapImage.style.objectFit = 'cover';
      mapImage.style.position = 'absolute';
      mapImage.style.top = '0';
      mapImage.style.left = '0';

      const svgOverlay = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svgOverlay.setAttribute('id', 'metaMapa-map-svg');
      svgOverlay.setAttribute('viewBox', '0 0 1366 768'); // Ajustar al tamaño real de tu imagen
      svgOverlay.setAttribute('style', 'width:100%;height:100%;position:absolute;top:0;left:0;pointer-events:none;z-index:2;');

      mapWrapper.appendChild(mapImage);
      mapWrapper.appendChild(svgOverlay);
      mapContainer.appendChild(mapWrapper);
      document.body.appendChild(mapContainer);
    }
  }

  private initRegions(): void {
    const svg = document.getElementById('metaMapa-map-svg') as unknown as SVGSVGElement;
    if (!svg) return;
    svg.innerHTML = "";

    this.regions.forEach(region => {
      const polygon = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
      polygon.setAttribute("id", region.id);
      polygon.setAttribute("points", region.points);
      polygon.setAttribute("fill", "rgba(255,255,0,0.3)");
      polygon.setAttribute("stroke", "orange");
      polygon.setAttribute("stroke-width", "4");
      polygon.setAttribute("style", "pointer-events:auto; cursor:pointer; transition: fill 0.3s;");
      polygon.setAttribute("data-mapid", region.mapId);

      polygon.setAttribute("tabindex", "0");
      polygon.setAttribute("aria-label", region.title);

      polygon.addEventListener('mouseover', function() {
        polygon.setAttribute('fill', 'rgba(255,165,0,0.5)');
      });
      polygon.addEventListener('mouseout', function() {
        polygon.setAttribute('fill', 'rgba(255,255,0,0.3)');
      });
      polygon.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectRegion(region.mapId);
      });

      svg.appendChild(polygon);
    });
  }

  private setupEventListeners(): void {
    // this.mapWrapper?.addEventListener('click', (e) => {
    //   if (!this.expanded) this.expandMap();
    // });
    this.mapOver?.addEventListener('click', (e) => {
      if (!this.expanded) this.expandMap();
    });
    this.closeButton.addEventListener('click', (e) => {
      e.stopPropagation();
      this.collapseMap();
    });
    this.mapOverlay.addEventListener('click', (e) => {
      if (e.target === this.mapOverlay) this.collapseMap();
    });
  }

  private expandMap(): void {
    this.expanded = true;
    this.mapWrapper?.classList.add('expanded');
    this.mapOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    this.mapOver!.style.display = 'none';
  }

  private collapseMap(): void {
    this.expanded = false;
    this.mapWrapper?.classList.remove('expanded');
    this.mapOverlay.classList.remove('active');
    document.body.style.overflow = '';
    this.mapOver!.style.display = 'block';
  }

  private selectRegion(mapId: string): void {
    if (mapAdministrator && typeof mapAdministrator.setMap === 'function') {
      mapAdministrator.setMap(mapId);
    }
    this.collapseMap();
  }

  private addStyles(): void {
    if (document.getElementById('portmap-svg-styles')) return;
    const style = document.createElement('style');
    style.id = 'portmap-svg-styles';
    style.innerHTML = `
      .metaMapa-map-container {
        position: absolute;
        top: 20px; right: 20px; z-index: 1001;
        width: 22vw; max-width: 400px; min-width: 180px;
      }
      .metaMapa-map-wrapper {
        aspect-ratio: 1366/768;
        width: 200px;
        max-width: 100vw;
        position: relative;
        border: 2px solid #334455;
        border-radius: 6px;
        overflow: hidden;
        transition: width 0.5s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.5s;
        cursor: pointer;
        background: #fff;
        box-shadow: 0 4px 8px rgba(0,0,0,0.3);
      }
      .metaMapa-map-wrapper.expanded {
        width: 80vw; max-width: 1200px;
        position: fixed; top: 50%; left: 50%;
        transform: translate(-50%, -50%) scale(1);
        z-index: 1001;
        background-color: rgba(255,255,255,0.95);
        box-shadow: 0 10px 25px rgba(0,0,0,0.5);
      }
      #metaMapa-map-image, #port-map-svg {
        width: 100%; height: 100%; position: absolute; top: 0; left: 0;
        display: block;
      }
      #port-map-svg { pointer-events: none; }
      .port-map-wrapper.expanded #port-map-svg { pointer-events: auto; }
      .map-overlay {
        position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
        background: rgba(0,0,0,0.5); z-index: 1000;
        display: none; opacity: 0; transition:opacity 0.4s;
      }
      .map-overlay.active { display:block; opacity: 1;}
      .close-button {
        position: absolute; top: 10px; right: 10px;
        width: 30px; height: 30px; background:rgba(255,0,0,0.7); color:white;
        border-radius: 50%; display: none; align-items: center; justify-content: center;
        cursor: pointer; font-weight: bold; z-index: 1003; text-align: center; line-height: 30px;
        pointer-events: auto; opacity: 0; transform: scale(0.5); transition:transform 0.3s,opacity 0.3s;
      }
      .port-map-wrapper.expanded .close-button { display: flex; opacity: 1; transform: scale(1);}
    `;
    document.head.appendChild(style);
  }
}

export function metaMapa_loader(){
  const metaMapaControlsContainer = document.getElementById('metaMapa-controls-UI');
  if (metaMapaControlsContainer) {
    metaMapaControlsContainer.innerHTML = metaMapaHTML;
    const portMap = new metaMapa();
  }
}