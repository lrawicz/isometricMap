import { camera, maxZoom, minZoom, scale, setScale, zoomSpeed } from "./camera";

let lastMouse:{x:number,y:number}={x:0,y:0}

import { mapAdministrator } from "./mapAdministrator";
import { getFistZFromMap } from "../tools/firstZ";
import { MovObjAdministrator } from "./MovingObjectAdministrator";
import { userSelection } from "./UserSelection";
let isDragging = false
export function setupCameraControls(canvas: HTMLCanvasElement) {
    canvas.addEventListener("mousedown", (e) => {
        isDragging = true;
        lastMouse.x = e.clientX;
        lastMouse.y = e.clientY;
      });
    canvas.addEventListener("mouseup", () => {
        isDragging = false;
    });
    canvas.addEventListener("mousemove", (e) => {
    if (isDragging) {
        const dx = (e.clientX - lastMouse.x) / scale;
        const dy = (e.clientY - lastMouse.y) / scale;
        camera.x -= dx;
        camera.y -= dy;
        lastMouse.x = e.clientX;
        lastMouse.y = e.clientY;
    }
    });

    
    
    canvas.addEventListener("mouseleave", (e) => {
        isDragging = false;
    });
    canvas.addEventListener("click", (e) => {
      if(isDragging)return null
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      getFistZFromMap({x:mouseX,y:mouseY})
    });
    canvas.addEventListener("wheel", (e) => {
       // e.preventDefault();
        // 1. Obtener coordenada del mouse relativa al canvas
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        // 2. Calcular coordenadas del mundo antes del zoom
        const worldX = (mouseX - canvas.width / 2) / scale + camera.x;
        const worldY = (mouseY) / scale + camera.y;
        
        // 3. Cambiar scale
        const delta = zoomSpeed * e.deltaY;
        const newScale = Math.min(Math.max(scale - delta, minZoom), maxZoom);
        // 4. Calcular nuevo cameraX y cameraY para mantener el mismo mundoX/worldY bajo el mouse
        camera.x = worldX - (mouseX - canvas.width / 2) / newScale;
        camera.y = worldY - (mouseY) / newScale;
        
        // 5. Actualizar scale
        setScale(newScale)
    },{passive:true});
    window.addEventListener("keydown", (e) => {
      if (e.key === "m" || e.key === "M") {
        mapAdministrator.changeMap()
        userSelection.setSelectedTile(null)
        userSelection.setObject(null)
        MovObjAdministrator.fetch()
      }
        
        if (e.key === "g" || e.key === "G") {
          //rotationState = (rotationState + 1) % 4; // Cicla entre 0-1-2-3
          rotateMapClockwise()
        }
      });
      
      function rotateMapClockwise() {
        let map: any[][] = mapAdministrator.getActiveMap()
        const rows = map.length;
        const cols = map[0].length;
        const rotated: (string | null)[][] = [];
      
        for (let x = 0; x < cols; x++) {
          rotated[x] = [];
          for (let y = rows - 1; y >= 0; y--) {
            rotated[x][rows - 1 - y] = map[y][x];
          }
        }
        //setActiveMap(rotated)
      }
}