import { map01 } from "../../data/maps/map01"
import { map02 } from "../../data/maps/map02"
import { map03 } from "../../data/maps/map03"
import { groundLevel, maxZLevel, waterLevel } from "../../data/Zlevel"
import { MovObjAdministrator } from "./MovingObjectAdministrator"
import { userSelection } from "./UserSelection"

export type map2D= (null|string)[][]
export type map3D= (null|string)[][][]
const cloneMap3D = <T>(m: T): T => structuredClone(m);

// export function cloneMap3D(map: map3D): map3D {
//     return map.map(layer =>
//       layer.map(row =>
//         [...row]               // copia de la fila (eje X)
//       )
//     );
// }
class MapAdministrator{
    private static _instance: MapAdministrator | null = null;
    
    allMaps:map3D[] = []
    allMaps_withoutObjects:map3D[] = []
    activeMap:map3D = []
    indexMap:number = 0
    public static get instance(): MapAdministrator {
        if (this._instance === null) {
          this._instance = new MapAdministrator();
        }
        return this._instance;
      }
    
    constructor(){

    }
    initialize(){
        this.allMaps_withoutObjects.push((this.generateMapWithZ([...map01])))
        this.allMaps_withoutObjects.push((this.generateMapWithZ([...map02])))
        this.allMaps_withoutObjects.push((this.generateMapWithZ([...map03])))
        this.allMaps = JSON.parse(JSON.stringify(this.allMaps_withoutObjects))
        
    }
    getActiveMap(){
        return this.allMaps[this.indexMap]
    }
    getActiveMap_withoutObjects(){
        return JSON.parse(JSON.stringify(this.allMaps_withoutObjects[this.indexMap]))
    }
    changeMap(){
        this.indexMap = (this.indexMap+1===this.allMaps.length)? 0:this.indexMap+1
        userSelection.setSelectedTile(null)
        userSelection.setObject(null)
        MovObjAdministrator.fetch()
        return [...this.allMaps[this.indexMap]]
    }

    generateMapWithZ(map:map2D):map3D{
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
        return [...tmp]
    }
    setActiveMap(map:map3D){
        this.allMaps[this.indexMap] =JSON.parse(JSON.stringify(map))
    }
}
export const mapAdministrator = MapAdministrator.instance;
