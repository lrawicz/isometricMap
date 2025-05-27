import { waterLevel } from "../../data/Zlevel";
import { camera, maxZoom, minZoom, scale } from "../isometric/camera";
import { menuCtx } from "../canvas";
import { mapAdministrator } from "../isometric/mapAdministrator";

let messages:string[]=["Hello World"]
export let logData:any={}
export function drawInfo(){
    const fontSize = 25
    menuCtx.fillStyle = "#FFFF";
    menuCtx.font = `${fontSize}px Arial `;
    messages = []
    messages.push(`${mapAdministrator.indexMap}`)
    messages.push(`Scale: ${scale.toFixed(2)} // min: ${minZoom}, max: ${maxZoom}`)
    messages.push(`Camera.x: ${camera.x.toFixed(2)}`)
    messages.push(`Camera.y: ${camera.y.toFixed(2)}`)
    messages.push(`nivel del agua: ${waterLevel+1}`)
    messages.push(`-------------`)
    messages.push(JSON.stringify(logData,null,2))
    setMenuMessage(messages)
   messages.map((message,index)=>{
        message.split("\n").map((msg:string,index2)=>{
            menuCtx.fillText(msg,10,40+(fontSize*1.2)*index + (fontSize)*index2);

        })
    })
}

export function setMenuMessage(text:string[]){
    messages = text
}
export function getMenuMessage(){
    return messages
}
export function setLogData(data:any){
    logData = data
}
