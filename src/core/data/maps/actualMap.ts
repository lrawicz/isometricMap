import { camera, scale } from "../../camera";
import { map01 } from "./map01";
import { map02 } from "./map02";
import { map03 } from "./map03";
let activeMap = map01
export let indexMap = 0
export const allMaps = [map01,map02,map03]
export function setActiveMap(map:any[][]){
    activeMap =map
}
export function getActiveMap(){
    return activeMap
}
export function changeMap(){
    indexMap = (indexMap+1===allMaps.length)? 0:indexMap+1
    setActiveMap(allMaps[indexMap])
}