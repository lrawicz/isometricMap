import { camera, maxZoom, minZoom, scale } from "../core/camera";
import { menuCtx } from "../core/canvas";
import { waterLevel } from "../data/Zlevel";

let messages:string[]=["Hello World"]
export function drawInfo(){
    const fontSize = 22
    menuCtx.fillStyle = "#FFFF";
    menuCtx.font = `${fontSize}px Arial `;
    messages = []
    messages.push(`Scale: ${scale.toFixed(2)} // min: ${minZoom}, max: ${maxZoom}`)
    messages.push(`Camera.x: ${camera.x.toFixed(2)}`)
    messages.push(`Camera.y: ${camera.y.toFixed(2)}`)
    messages.push(`nivel del agua: ${waterLevel+1}`)
    setMenuMessage(messages)
    messages.map((message,index)=>{
        menuCtx.fillText(message,10,40+(fontSize*1.2)*index);
    })
}

export function setMenuMessage(text:string[]){
    messages = text
}
export function getMenuMessage(){
    return messages
}
