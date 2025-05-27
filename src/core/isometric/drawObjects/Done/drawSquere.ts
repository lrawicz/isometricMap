import { isometricCtx } from "../../../canvas";
import { scale } from "../../camera";

export function drawSquere(x:number,y:number,color:string="red"){
        isometricCtx.fillStyle = color
        isometricCtx.fillRect(x,y,50*scale,50*scale)
}