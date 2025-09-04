import { globalConfig } from "../../../globalConfig"
import { isometricCanvas } from "../../canvas";
import { TILE_DEPTH_HEIGHT, TILE_HEIGHT_HALF, TILE_WIDTH_HALF } from "../../tools/isometricTools";
import { cameraProps, DynamicObject } from "../interfaces";

//export let rotationState:0|90|180|270 = 0;


class Camera{
  public  rotationState:0|90|180|270 = 0;

  private static _instance: Camera | null = null
  public isCameraDirty = true;
  
  private _actual:cameraProps = {x:0,y:0,scale:0.01}
  private _future:cameraProps = {x:0,y:0,scale:0.01}

  public zoomSpeed =0.001
  public minZoom = 0.06
  public maxZoom = 8

  public static getInstance(): Camera {
    if (this._instance === null) {
      this._instance = new Camera();
    }
    return this._instance;
  }
  rotateCamera(number:90|180|270){
    
  }
  MoveCameraDirectly(value:Partial<cameraProps>){
    this._actual = {...this._actual,...value}
    this._future = {...this._actual}
    this.isCameraDirty = true;
  }
  moveCameraIndirectlyToObject(entity:DynamicObject){
    const newScale = 0.33;

    // 1. Calcular el centro del canvas en coordenadas lógicas (CSS pixels)
    const dpr = window.devicePixelRatio || 1;
    const canvasCenterX = (isometricCanvas.width / dpr) / 2;
    const canvasCenterY = (isometricCanvas.height / dpr) / 2;

    // 2. Calcular las coordenadas "proyectadas en el mundo" del objeto.
    //    Esto es la posición en pantalla si la cámara estuviera en (0,0) y la escala fuera 1.
    const worldProjX = (entity.position.x - entity.position.y) * TILE_WIDTH_HALF;
    const worldProjY = (entity.position.x + entity.position.y) * TILE_HEIGHT_HALF - entity.position.z * TILE_DEPTH_HEIGHT;

    // 3. Calcular la nueva posición de la cámara para centrar el objeto.
    //    La fórmula es: newCamera.x = worldProjX * newScale - targetScreenX
    const newCameraX = worldProjX * newScale - canvasCenterX;
    const newCameraY = worldProjY * newScale - canvasCenterY;

    // 4. Mover la cámara indirectamente a la nueva posición y escala.
    this.MoveCameraIndirectly({ x: newCameraX, y: newCameraY, scale: newScale });
  }

  MoveCameraIndirectly(value:Partial<cameraProps>){
    this._future = {...this._future,...value}
    this.isCameraDirty = true;
  }
  updateActualValue(){
    let factor = 1;
    const speed = 1/4 // (% of FPS) === (amount of seconds)
    let oldValue = {
      x:Math.round(this._actual.x*factor)/factor,
      y:Math.round(this._actual.y*factor)/factor,
      scale:this._actual.scale
    }
    let newcamera2 = {
      x:Math.round(this._future.x*factor)/factor,
      y:Math.round(this._future.y*factor)/factor,
      scale:this._future.scale
    }
    const diffX = Math.abs(oldValue.x-newcamera2.x)/ (globalConfig.FPS*speed)
    const diffY = Math.abs(oldValue.y-newcamera2.y)/ (globalConfig.FPS*speed)
    const diffScale = Math.abs(oldValue.scale-newcamera2.scale)/ (globalConfig.FPS*speed)
    this._actual.x = oldValue.x>= newcamera2.x?oldValue.x-diffX :oldValue.x+diffX 
    this._actual.y = (oldValue.y>= newcamera2.y)?oldValue.y-diffY :oldValue.y+diffY
    this._actual.scale = oldValue.scale>= newcamera2.scale?oldValue.scale-diffScale :oldValue.scale+diffScale


    if( Math.round(oldValue.x) !== Math.round(this._actual.x) 
        || Math.round(oldValue.y) !== Math.round(this._actual.y)
        || Math.round(oldValue.scale) !== Math.round(this._actual.scale)
    )
      this.isCameraDirty = true;
    
  }
  getActualValue(){
    return this._actual;
  }
  getFutureValue(){
    return this._future;
  }
}
export const camera = Camera.getInstance();