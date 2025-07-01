import { map2D } from "../../../../core/isometric/singletons/mapAdministrator";

export const subMapGrass:{start:{x:number,y:number},map:map2D } ={
    start:{x:15,y:10},
    map:createMap()
}
function createMap(){
    let result:string[][] =[]
    const maxX= 60
    const maxY= 125
    for (let y = 0; y < maxY; y++) {
        result.push([])
    for (let x = 0; x < maxX; x++) {
        result[y].push("floor-grass")
    }}
    return result
}