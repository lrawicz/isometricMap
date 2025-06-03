import { getWaterLevel } from "../../data/Zlevel";
import { camera, maxZoom, minZoom, scale } from "../isometric/camera";
import { menuCtx, logCtx } from "../canvas";
import { mapAdministrator } from "../isometric/singletons/mapAdministrator";

let messagesCamera: string[] = ["Hello World"]
let messagesObject: string[] = ["Hello World"]
const fontSize = 14;

export let logData: any = {}

export function drawInfo() {
    drawCameraInfo();
    drawObjectInfo();
}

function drawCameraInfo() {
    menuCtx.fillStyle = "#FFFF";
    menuCtx.font = `${fontSize}px Arial `;
    messagesCamera = []
    messagesCamera.push(`${mapAdministrator.indexMap}`)
    messagesCamera.push(`Scale: ${scale.toFixed(2)} // min: ${minZoom}, max: ${maxZoom}`)
    messagesCamera.push(`Camera.x: ${camera.x.toFixed(2)}`)
    messagesCamera.push(`Camera.y: ${camera.y.toFixed(2)}`)
    messagesCamera.push(`nivel del agua: ${getWaterLevel() + 1}`)

    setMenuMessageCamera(messagesCamera)
    messagesCamera.map((message, index) => {
        message.split("\n").map((msg: string, index2) => {
            menuCtx.fillText(msg, 0, 10 + (fontSize * 1.2) * index + (fontSize) * index2);

        })
    })
}

function drawObjectInfo() {
    logCtx.fillStyle = "#FFFF";
    logCtx.font = `${fontSize}px Arial `;
    messagesObject = []
    messagesObject.push(`${mapAdministrator.indexMap}`)
    messagesObject.push(JSON.stringify(logData, null, 2))
    setMenuMessageObject(messagesObject)
    messagesObject.map((message, index) => {
        message.split("\n").map((msg: string, index2) => {
            logCtx.fillText(msg, 0, 10 + (fontSize * 1.2) * index + (fontSize) * index2);

        })
    })
}

export function setMenuMessageObject(text: string[]) {
    messagesObject = text
}

export function getMenuMessageObject() {
    return messagesObject
}

export function setMenuMessageCamera(text: string[]) {
    messagesCamera = text
}
export function getMenuMessageCamera() {
    return messagesCamera
}
export function setLogData(data: any) {
    logData = data
}
