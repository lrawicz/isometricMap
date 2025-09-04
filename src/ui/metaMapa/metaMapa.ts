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
      mapId: 'general',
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
    //this.verifyOrCreateElements(); // No entiendo la necesidad de esta funcion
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
    //this.addStyles();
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

  }

export function metaMapa_loader(){
  const metaMapaControlsContainer = document.getElementById('metaMapa-controls-UI');
  if (metaMapaControlsContainer) {
    metaMapaControlsContainer.innerHTML = metaMapaHTML;
    const portMap = new metaMapa();
  }
}