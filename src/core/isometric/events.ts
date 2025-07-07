import { camera } from "./singletons/camera";
import { mapAdministrator } from "./singletons/mapAdministrator";
import { getFirstZFromMap } from "../tools/firstZ";
import { drawInfo } from "../menu/menu";

// --- Estado para interacciones (mouse y táctil) ---
let isPointerDown = false; // Verdadero si el mouse está presionado o hay un toque activo
let activePointerType: 'mouse' | 'touch' | null = null;

let isPanning = false;      // Verdadero si se está haciendo paneo (mouse o un dedo)
let isPinching = false;     // Verdadero si se está haciendo zoom con dos dedos

let lastPanPosition = { x: 0, y: 0 }; // Última posición para paneo (clienteX/Y)
let pointerDragStart = { x: 0, y: 0 }; // Posición inicial del puntero para detectar tap/click (clienteX/Y)
let pointerMovedSignificantly = false; // Si el puntero se movió más allá del umbral después de presionar

const DRAG_THRESHOLD = 5; // Píxeles antes de que se considere un arrastre en lugar de un clic

// Estado específico para pinch-zoom
let initialPinchDistance = 0;
let baseScaleAtPinchStart = 1.0;
let pinchStartFocusWorld = { x: 0, y: 0 }; // Punto del mundo en el foco del pinch (coordenadas del mundo proyectado)

// --- Funciones auxiliares para gestos táctiles ---
function calculateDistance(touch1: Touch, touch2: Touch): number {
    const dx = touch1.clientX - touch2.clientX;
    const dy = touch1.clientY - touch2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
}

function calculateMidpoint(pos1: { x: number, y: number }, pos2: { x: number, y: number }): { x: number, y: number } {
    return {
        x: (pos1.x + pos2.x) / 2,
        y: (pos1.y + pos2.y) / 2,
    };
}

export function setupCameraControls(canvas: HTMLCanvasElement) {
    // --- Eventos de Mouse ---
    canvas.addEventListener("mousedown", (e) => {
        if (e.button !== 0) return; // Solo botón izquierdo
        isPointerDown = true;
        activePointerType = 'mouse';
        isPanning = true;
        isPinching = false;

        lastPanPosition = { x: e.clientX, y: e.clientY };
        pointerDragStart = { x: e.clientX, y: e.clientY };
        pointerMovedSignificantly = false;
    });

    canvas.addEventListener("mouseup", (e) => {
        if (!isPointerDown || activePointerType !== 'mouse') return;

        if (isPanning && !pointerMovedSignificantly) {
            const rect = canvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            getFirstZFromMap({ x: mouseX, y: mouseY });
            
        }
        isPointerDown = false;
        activePointerType = null;
        isPanning = false;
    });

    canvas.addEventListener("mousemove", (e) => {
        if (!isPointerDown || activePointerType !== 'mouse' || !isPanning) return;
        const currentMousePosition = { x: e.clientX, y: e.clientY };
        const deltaX = currentMousePosition.x - lastPanPosition.x;
        const deltaY = currentMousePosition.y - lastPanPosition.y;
        if (!pointerMovedSignificantly) {
            const dx = Math.abs(currentMousePosition.x - pointerDragStart.x);
            const dy = Math.abs(currentMousePosition.y - pointerDragStart.y);
            if (dx > DRAG_THRESHOLD || dy > DRAG_THRESHOLD) {
                pointerMovedSignificantly = true;
            }
        }
        camera.MoveCameraDirectly({x:camera.getActualValue().x-deltaX,y:camera.getActualValue().y-deltaY})
        camera.isCameraDirty = true

        lastPanPosition = currentMousePosition;
    });

    canvas.addEventListener("mouseleave", (e) => {
        if (activePointerType === 'mouse') {
            //isPointerDown = false;
            isPanning = false;
            activePointerType = null;
        }
    });

    canvas.addEventListener("wheel", (e) => {
        e.preventDefault(); // Prevenir el scroll de la página
        // 1. Obtener coordenada del mouse relativa al canvas
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        // 2. Calcular coordenadas del "mundo proyectado no escalado" bajo el cursor ANTES del zoom
        // screen_coord = world_proj_coord * current_scale - camera_coord
        // world_proj_coord = (screen_coord + camera_coord) / current_scale
        const worldProjX_at_mouse_before_zoom = (mouseX + camera.getActualValue().x) / camera.getActualValue().scale;
        const worldProjY_at_mouse_before_zoom = (mouseY + camera.getActualValue().y) / camera.getActualValue().scale;
        
        // 3. Cambiar scale
        const delta = camera.zoomSpeed * e.deltaY;
        const oldScale = camera.getActualValue().scale;
        const newGlobalScale = Math.min(Math.max(oldScale - delta, camera.minZoom), camera.maxZoom);

        if (newGlobalScale !== oldScale) {
            // 4. Ajustar la cámara para que el punto del mundo bajo el mouse permanezca bajo el mouse
            // mouseX = worldProjX_at_mouse_before_zoom * newGlobalScale - new_camera.x
            // new_camera.x = worldProjX_at_mouse_before_zoom * newGlobalScale - mouseX
            camera.MoveCameraDirectly({
                    x:worldProjX_at_mouse_before_zoom * newGlobalScale - mouseX,
                    y:worldProjY_at_mouse_before_zoom * newGlobalScale - mouseY
                })
            // 5. Actualizar scale
            camera.MoveCameraDirectly({scale:newGlobalScale})
            camera.isCameraDirty = true
            drawInfo()
        }
    },{ passive: false }); // passive: false es necesario para preventDefault

    // --- Eventos Táctiles ---
    canvas.addEventListener("touchstart", (e) => {
        e.preventDefault();
        isPointerDown = true;
        activePointerType = 'touch';

        if (e.touches.length === 1) {
            isPanning = true;
            isPinching = false;
            const touch = e.touches[0];
            lastPanPosition = { x: touch.clientX, y: touch.clientY };
            pointerDragStart = { x: touch.clientX, y: touch.clientY };
            pointerMovedSignificantly = false;
        } else if (e.touches.length >= 2) {
            isPanning = false;
            isPinching = true;
            pointerMovedSignificantly = true; // Pinching siempre es un movimiento significativo

            initialPinchDistance = calculateDistance(e.touches[0], e.touches[1]);
            baseScaleAtPinchStart = camera.getActualValue().scale;

            const rect = canvas.getBoundingClientRect();
            const t0Screen = { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
            const t1Screen = { x: e.touches[1].clientX - rect.left, y: e.touches[1].clientY - rect.top };
            const midScreen = calculateMidpoint(t0Screen, t1Screen);

            pinchStartFocusWorld = {
                x: (midScreen.x + camera.getActualValue().x) / camera.getActualValue().scale,
                y: (midScreen.y + camera.getActualValue().y) / camera.getActualValue().scale,
            };
        }
    }, { passive: false });

    canvas.addEventListener("touchmove", (e) => {
        e.preventDefault();
        if (!isPointerDown || activePointerType !== 'touch') return;

        if (isPanning && e.touches.length === 1) {
            const touch = e.touches[0];
            const currentTouchPosition = { x: touch.clientX, y: touch.clientY };
            const deltaX = currentTouchPosition.x - lastPanPosition.x;
            const deltaY = currentTouchPosition.y - lastPanPosition.y;

            if (!pointerMovedSignificantly) {
                const dx = Math.abs(currentTouchPosition.x - pointerDragStart.x);
                const dy = Math.abs(currentTouchPosition.y - pointerDragStart.y);
                if (dx > DRAG_THRESHOLD || dy > DRAG_THRESHOLD) {
                    pointerMovedSignificantly = true;
                }
            }
            camera.MoveCameraDirectly({x:camera.getActualValue().x - deltaX,y:camera.getActualValue().y - deltaY})
            camera.isCameraDirty = true;
            lastPanPosition = currentTouchPosition;

        } else if (isPinching && e.touches.length >= 2) {
            const currentPinchDist = calculateDistance(e.touches[0], e.touches[1]);
            if (initialPinchDistance > 0) {
                const scaleMultiplier = currentPinchDist / initialPinchDistance;
                let newGlobalScale = baseScaleAtPinchStart * scaleMultiplier;
                newGlobalScale = Math.min(Math.max(newGlobalScale, camera.minZoom), camera.maxZoom);

                if (newGlobalScale !== camera.getActualValue().scale) {
                    const rect = canvas.getBoundingClientRect();
                    const t0Screen = { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
                    const t1Screen = { x: e.touches[1].clientX - rect.left, y: e.touches[1].clientY - rect.top };
                    const currentMidScreen = calculateMidpoint(t0Screen, t1Screen);

                    camera.MoveCameraDirectly({
                        x:pinchStartFocusWorld.x * newGlobalScale - currentMidScreen.x,
                        y: pinchStartFocusWorld.y * newGlobalScale - currentMidScreen.y
                    })
                    camera.MoveCameraDirectly({scale:newGlobalScale})
                    camera.isCameraDirty = true
                }
            }
        }
    }, { passive: false });

    const handleTouchEndOrCancel = (e: TouchEvent) => {
        e.preventDefault();
        if (!isPointerDown || activePointerType !== 'touch') return;

        if (e.touches.length === 0) { // Último dedo levantado
            if (isPanning && !pointerMovedSignificantly && e.changedTouches.length > 0) { // Era un tap de un solo dedo
                const rect = canvas.getBoundingClientRect();
                const touch = e.changedTouches[0];
                const tapX = touch.clientX - rect.left;
                const tapY = touch.clientY - rect.top;
                getFirstZFromMap({ x: tapX, y: tapY });
            }
            isPointerDown = false;
            activePointerType = null;
            isPanning = false;
            isPinching = false;
        } else if (e.touches.length === 1) { // Un dedo queda (transición de pinch a pan)
            isPinching = false; // Ya no es pinch
            isPanning = true;   // Ahora es pan
            const touch = e.touches[0];
            lastPanPosition = { x: touch.clientX, y: touch.clientY };
            pointerDragStart = { x: touch.clientX, y: touch.clientY }; // Reset para el nuevo gesto
            pointerMovedSignificantly = false; // Reset para el nuevo gesto
        }
    };

    canvas.addEventListener("touchend", handleTouchEndOrCancel, { passive: false });
    canvas.addEventListener("touchcancel", handleTouchEndOrCancel, { passive: false });

    // --- Eventos de Teclado (sin cambios) ---
    window.addEventListener("keydown", (e) => {
      // change MAP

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