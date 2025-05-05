import { detectTileLevel, getIsoCandidatesFromClick, screenToIsoCandidates } from "../tools/math";
import { camera, lastMouse, maxZoom, minZoom, scale, setScale } from "./camera";
//import { changeMap, getActiveMap, setActiveMap } from "./data/maps/actualMap";

import { waterLevel } from "../data/Zlevel";
import { changeMap, getActiveMap, setActiveMap } from "./map";
import { setMenuMessage } from "../menuInfo/menu";
import { screenToIso, screenToIso2, screenToIso_byChatGPT } from "../tools/screenToIso";
let isDragging = false
export function setupCameraControls(canvas: HTMLCanvasElement) {
    canvas.addEventListener("mousedown", (e) => {
        isDragging = true;
        lastMouse.x = e.clientX;
        lastMouse.y = e.clientY;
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
    canvas.addEventListener("mouseup", () => {
        isDragging = false;
    });
    
    
    canvas.addEventListener("mouseleave", () => {
        isDragging = false;
    });
    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
       //screenToIso_v4(mouseX,mouseY,0);
       const possibles = screenToIso_byChatGPT(mouseX,mouseY)
       console.log("possibles")
      console.log(possibles[0])
      let messages:string[] =[]

      //console.log("camera",camera)
      //console.log("scale",scale)

      //const nivel = detectTileLevel(mouseX, mouseY, tile.x, tile.y,waterLevel);
      //console.log(`Click en ${tile.x},${tile.y} en nivel visual ${nivel}`);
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
        const zoomSpeed = 0.001;
        const delta = e.deltaY * zoomSpeed;
        const newScale = Math.min(Math.max(scale - delta, minZoom), maxZoom);
        console.log(newScale)
        // 4. Calcular nuevo cameraX y cameraY para mantener el mismo mundoX/worldY bajo el mouse
        camera.x = worldX - (mouseX - canvas.width / 2) / newScale;
        camera.y = worldY - (mouseY) / newScale;
        
        // 5. Actualizar scale
        setScale(newScale)
    },{passive:true});
    window.addEventListener("keydown", (e) => {
      if (e.key === "m" || e.key === "M") changeMap()
        
        if (e.key === "g" || e.key === "G") {
          //rotationState = (rotationState + 1) % 4; // Cicla entre 0-1-2-3
          rotateMapClockwise()
        }
      });
      
      function rotateMapClockwise() {
        let map: any[][] = getActiveMap()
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