import { camera } from "../isometric/singletons/camera";
import { mapAdministrator } from "../isometric/singletons/mapAdministrator";
import { cameraInfo_visualizer } from "../../ui/JSONVisualizer2/JSONVisualizer2";

export let logData: any = {}

export function drawInfo() {
    cameraInfo_visualizer.visualize({camera:{
        map: mapAdministrator.indexMap,
        scale: camera.getActualValue().scale.toFixed(2),
        minZoom: camera.minZoom,
        maxZoom: camera.maxZoom,
        cameraX: camera.getActualValue().x.toFixed(2),
        cameraY: camera.getActualValue().y.toFixed(2),
    }})
    
}