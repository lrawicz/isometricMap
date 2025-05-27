import { all2DMaps } from "../../data/maps/allmaps"
import { groundLevel, maxZLevel, waterLevel } from "../../data/Zlevel"
import { MovObjAdministrator } from "./MovingObjectAdministrator"
import { userSelection } from "./UserSelection"

export type map2D= (null|string)[][]
export type map3D= (null|string)[][][]

class MapAdministrator{
    private static _instance: MapAdministrator | null = null;
    
    allMaps:Record<string,map3D> = {}
    allMaps_withoutObjects:Record<string,map3D> = {}
    activeMap:map3D = []
    indexMap:string = ""
    public static get instance(): MapAdministrator {
        if (this._instance === null) {
          this._instance = new MapAdministrator();
        }
        return this._instance;
      }
    
    constructor(){

    }
    initialize(){
        const all2DMapsKeys = Object.keys(all2DMaps)
        
        Object.entries(all2DMaps).map((value:[string,map2D],index)=>{
            const mapKey = value[0]
            const map2D = value[1]
            this.allMaps_withoutObjects[mapKey] = this.generateMapWithZ([...map2D])
        })

        this.allMaps = JSON.parse(JSON.stringify(this.allMaps_withoutObjects))
        this.indexMap = all2DMapsKeys[0]
        this.activeMap = this.allMaps[this.indexMap]
    }
    getActiveMap(){
        return this.allMaps[this.indexMap]
    }
    getActiveMap_withoutObjects(){
        return JSON.parse(JSON.stringify(this.allMaps_withoutObjects[this.indexMap]))
    }
    changeMap(){
        const all2DMapsKeys = Object.keys(all2DMaps)
        for (let index = 0; index < all2DMapsKeys.length; index++) {
            const element = all2DMapsKeys[index];
            if (element === this.indexMap) {
                this.indexMap = all2DMapsKeys[(index+1)%all2DMapsKeys.length]
                break;
            }
        }
        this.activeMap = this.allMaps[this.indexMap]
        return this.activeMap
        // this.indexMap = (this.indexMap+1===this.allMaps.length)? 0:this.indexMap+1
        // userSelection.setSelectedTile(null)
        // userSelection.setObject(null)
        // MovObjAdministrator.fetch()
        // return [...this.allMaps[this.indexMap]]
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
                    if(z<=waterLevel && tmp[z][y][x] === null) {
                        tmp[z][y][x] =  "floor-water" //add water level
                    } else{
                        if(z<=groundLevel) tmp[z][y][x] =map[y][x] //build until ground
                    }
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
