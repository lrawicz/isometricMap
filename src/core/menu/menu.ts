import { camera, maxZoom, minZoom, scale } from "../isometric/camera";
import { mapAdministrator } from "../isometric/singletons/mapAdministrator";
import { JSONVisualizer_CameraInfo } from "../../ui/JSONVisualizer/JSONVisualizer";
import { cameraInfo_visualizer } from "../../ui/JSONVisualizer2/JSONVisualizer2";

export let logData: any = {}

export function drawInfo() {
    cameraInfo_visualizer.visualize({camera:{
        map: mapAdministrator.indexMap,
        scale: scale.toFixed(2),
        minZoom: minZoom,
        maxZoom: maxZoom,
        cameraX: camera.x.toFixed(2),
        cameraY: camera.y.toFixed(2),
    }})
}