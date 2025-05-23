import { camera, maxZoom, minZoom, scale, setScale, zoomSpeed } from "./camera";

let lastMouse:{x:number,y:number}={x:0,y:0}

import { mapAdministrator } from "./mapAdministrator";
import { getFistZFromMap } from "../tools/firstZ";
import { MovObjAdministrator } from "./MovingObjectAdministrator";
import { userSelection } from "./UserSelection";

let isDragging = false
// Para distinguir clic de arrastre
let dragStartMouse = { x: 0, y: 0 };
const DRAG_THRESHOLD = 5; // Píxeles antes de que se considere un arrastre en lugar de un clic
let wasDragging = false; // Para evitar el clic después de un arrastre

export function setupCameraControls(canvas: HTMLCanvasElement) {
    canvas.addEventListener("mousedown", (e) => {
        isDragging = true;
        wasDragging = false; // Resetear al inicio del mousedown
        lastMouse.x = e.clientX;
        lastMouse.y = e.clientY;
        dragStartMouse.x = e.clientX;
        dragStartMouse.y = e.clientY;
      });

    canvas.addEventListener("mouseup", (e) => {
        if (isDragging && !wasDragging) { // Si el mouse se presionó y no se arrastró significativamente
            const rect = canvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            getFistZFromMap({ x: mouseX, y: mouseY });
        }
        isDragging = false;
    });

    canvas.addEventListener("mousemove", (e) => {
    if (isDragging) {
        const deltaX = e.clientX - lastMouse.x;
        const deltaY = e.clientY - lastMouse.y;

        if (Math.abs(e.clientX - dragStartMouse.x) > DRAG_THRESHOLD || Math.abs(e.clientY - dragStartMouse.y) > DRAG_THRESHOLD) {
            wasDragging = true; // Se considera un arrastre
        }

        // El movimiento de la cámara es 1:1 con el movimiento del mouse en píxeles de pantalla
        camera.x -= deltaX;
        camera.y -= deltaY;

        lastMouse.x = e.clientX;
        lastMouse.y = e.clientY;
    }
    });

    canvas.addEventListener("mouseleave", (e) => {
        isDragging = false; // Detener el arrastre si el mouse sale del canvas
    });

    // El listener de 'click' original ya no es necesario si se maneja en 'mouseup'
    // canvas.addEventListener("click", (e) => { ... });

    canvas.addEventListener("wheel", (e) => {
        e.preventDefault(); // Prevenir el scroll de la página
        // 1. Obtener coordenada del mouse relativa al canvas
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        // 2. Calcular coordenadas del "mundo proyectado no escalado" bajo el cursor ANTES del zoom
        // screen_coord = world_proj_coord * current_scale - camera_coord
        // world_proj_coord = (screen_coord + camera_coord) / current_scale
        const worldProjX_at_mouse_before_zoom = (mouseX + camera.x) / scale;
        const worldProjY_at_mouse_before_zoom = (mouseY + camera.y) / scale;
        
        // 3. Cambiar scale
        const delta = zoomSpeed * e.deltaY;
        const oldScale = scale;
        const newGlobalScale = Math.min(Math.max(oldScale - delta, minZoom), maxZoom);

        if (newGlobalScale !== oldScale) {
            // 4. Ajustar la cámara para que el punto del mundo bajo el mouse permanezca bajo el mouse
            // mouseX = worldProjX_at_mouse_before_zoom * newGlobalScale - new_camera.x
            // new_camera.x = worldProjX_at_mouse_before_zoom * newGlobalScale - mouseX
            camera.x = worldProjX_at_mouse_before_zoom * newGlobalScale - mouseX;
            camera.y = worldProjY_at_mouse_before_zoom * newGlobalScale - mouseY;
            
            // 5. Actualizar scale
            setScale(newGlobalScale);
        }
    },{ passive: false }); // passive: false es necesario para preventDefault

    window.addEventListener("keydown", (e) => {
      // change MAP
      if (e.key === "m" || e.key === "M")  mapAdministrator.changeMap()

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