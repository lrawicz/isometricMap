import { isometricCtx } from "../../../canvas";
import { camera } from "../../singletons/camera";

export function drawSquere(x:number,y:number,color:string="red"){
        isometricCtx.fillStyle = color
        isometricCtx.fillRect(x,y,50*camera.getActualValue().scale,50*camera.getActualValue().scale)
}