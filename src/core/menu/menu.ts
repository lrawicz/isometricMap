import { camera, maxZoom, minZoom, scale } from "../isometric/camera";
import { mapAdministrator } from "../isometric/singletons/mapAdministrator";
import { JSONVisualizer_CameraInfo } from "../../ui/JSONVisualizer/JSONVisualizer";

export let logData: any = {}

export function drawInfo() {
    JSONVisualizer_CameraInfo.visualize({
        map: mapAdministrator.indexMap,
        scale: scale.toFixed(2),
        minZoom: minZoom,
        maxZoom: maxZoom,
        cameraX: camera.x.toFixed(2),
        cameraY: camera.y.toFixed(2),
    }, "camera Data")
}