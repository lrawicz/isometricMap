export let camera:{x:number,y:number} = {x:0,y:0};
export let scale = 1;
export let lastMouse:{x:number,y:number}={x:0,y:0}
export let isDragging:boolean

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
    
    canvas.addEventListener("wheel", (e) => {
        e.preventDefault();
        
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
        const newScale = Math.min(Math.max(scale - delta, 0.5), 3);
        
        // 4. Calcular nuevo cameraX y cameraY para mantener el mismo mundoX/worldY bajo el mouse
        camera.x = worldX - (mouseX - canvas.width / 2) / newScale;
        camera.y = worldY - (mouseY) / newScale;
        
        // 5. Actualizar scale
        scale = newScale;
    });
}