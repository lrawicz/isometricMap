import { map2D } from "../../../core/isometric/singletons/mapAdministrator";
import { subMapContainers } from "./subMaps/subMapaContainers";
import { subMapPostaMediana } from "./subMaps/port/submapPostaMediana";
import { subMapMainColumn } from "./subMaps/port/submapMainColumn";
import { submapPortFinal } from "./subMaps/port/submapPortFinal";
import { subMapGrass } from "./subMaps/submapGrass";
import { subMapParking } from "./subMaps/subParking";

const maxX:number = 127
const maxY:number = 150
export function getGeneralMap():map2D{
  let result:map2D = []
  let allSubMaps = [
    subMapGrass,
    subMapMainColumn,
    subMapPostaMediana,
    submapPortFinal,
    subMapContainers,
    subMapParking
  ]
  for (let y = 0; y <  maxY; y++) {
    result.push([])
  for (let x = 0; x < maxX; x++) {
    result[y].push(null)
  }}
  for (let i = 0; i < allSubMaps.length; i++) {
    const subMap = allSubMaps[i];
    for (let y = subMap.start.y; y < subMap.start.y + subMap.map.length; y++) {
    for (let x = subMap.start.x; x <  subMap.start.x +subMap.map[y-subMap.start.y].length ; x++) {
      result[y][x] = subMap.map[y-subMap.start.y][x -subMap.start.x]
    }}

  }
  return result
}