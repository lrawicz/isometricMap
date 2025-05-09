import { map01 } from "../../data/maps/map01"
import { map02 } from "../../data/maps/map02"
import { map03 } from "../../data/maps/map03"
import { groundLevel, maxZLevel, waterLevel } from "../../data/Zlevel"

export let allMaps:(null|string)[][][][] = []
export function loadMaps(){
    allMaps.push(generateMapWithZ(map01))
    allMaps.push(generateMapWithZ(map02))
    allMaps.push(generateMapWithZ(map03))
}
let activeMap:(null|string)[][][] = allMaps[0]
export let indexMap = 0
export function setActiveMap(map:(null|string)[][][]){
    activeMap =map
    allMaps[indexMap] = map
}
export function getActiveMap(){
    return allMaps[indexMap]
}
export function changeMap(){
    indexMap = (indexMap+1===allMaps.length)? 0:indexMap+1
    setActiveMap(allMaps[indexMap])
}


export function generateMapWithZ(map:(null|string)[][]):(null|string)[][][]{
              // z  y  x
    let tmp:any [ ][ ][ ] = []
    for (let z = 0; z <= maxZLevel; z++) {
        tmp.push([])
        for (let y = 0; y < map.length; y++) {
            tmp[z].push([])
            for (let x = 0; x < map[0].length; x++) {
                tmp[z][y].push(null)
                //tmp[z][y][x] = map[y][x]

                //water case
                if(z<=waterLevel && tmp[z][y][x] === null) tmp[z][y][x] =  "water" //add water level


                //ground case
                if(map[y][x] ==="ground"){
                    if(z<=groundLevel) tmp[z][y][x] =map[y][x] //build until ground
                }
                //tmp[z][y][x] = "water"
            }
        }
    }
    return tmp
}