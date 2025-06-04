import { all2DMaps } from "../../../data/maps/allmaps"
import { groundLevel, maxZLevel, getWaterLevel, registerWaterLevelCallback } from "../../../data/Zlevel"
import { drawObject } from "../drawObjects/drawObject"
import { ObjAdministrator } from "./objectAdministrator"
import { MovingObject } from "../types"
import { userSelection } from "./UserSelection"
import { getVisibleIsometricRange } from "../../tools/isometricTools"

export type map2D = (null | string)[][]
export type map3D = (null | string)[][][]

class MapAdministrator {
    private static _instance: MapAdministrator | null = null;

    allMaps: Record<string, map3D> = {}
    activeMap: map3D = []
    indexMap: string = ""
    public static get instance(): MapAdministrator {
        if (this._instance === null) {
            this._instance = new MapAdministrator();
            registerWaterLevelCallback(() => {
                this._instance!.updateWaterLevels();
            });
        }
        return this._instance;
    }

    constructor() {
    }

    initialize() {
        const all2DMapsKeys = Object.keys(all2DMaps)

        Object.entries(all2DMaps).forEach(([mapKey, map2D]) => {
            this.allMaps[mapKey] = this.generateMapWithZ([...map2D]);
        });

        this.indexMap = all2DMapsKeys[0]
        this.activeMap = this.allMaps[this.indexMap]
    }
    getActiveMap() {
        return this.allMaps[this.indexMap]
    }
    getActiveMap_withoutObjects() {
        return JSON.parse(JSON.stringify(this.allMaps[this.indexMap]))
    }
    changeMap() {
        const all2DMapsKeys = Object.keys(all2DMaps)
        for (let index = 0; index < all2DMapsKeys.length; index++) {
            const element = all2DMapsKeys[index];
            if (element === this.indexMap) {
                this.indexMap = all2DMapsKeys[(index + 1) % all2DMapsKeys.length]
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

    generateMapWithZ(map: map2D): map3D {
        let tmp: map3D = [];
        const waterLevel = getWaterLevel();

        for (let z = 0; z <= maxZLevel; z++) {
            tmp.push([]);
            for (let y = 0; y < map.length; y++) {
                tmp[z].push([]);
                for (let x = 0; x < map[0].length; x++) {
                    if (z === 0 && map[y][x] === null) {
                        tmp[z][y][x] = "floor-water";
                    } else if (z <= waterLevel && z > 0 && map[y][x] === null) {
                        tmp[z][y][x] = "floor-water";
                    } else if (z <= groundLevel) {
                        tmp[z][y][x] = map[y][x];
                    } else {
                        tmp[z][y][x] = null;
                    }
                }
            }
        }
        return tmp;
    }
    setActiveMap(map: map3D) {
        this.allMaps[this.indexMap] = JSON.parse(JSON.stringify(map))
    }

    public updateWaterLevels(): void {
        const currentWaterLevel = getWaterLevel();

        Object.keys(this.allMaps).forEach(mapKey => {
            const baseMap = this.allMaps[mapKey][0];
            const map3D = this.allMaps[mapKey];

            for (let z = 0; z <= maxZLevel; z++) {
                let waterTilesAdded = 0;
                let waterTilesRemoved = 0;

                for (let y = 0; y < baseMap.length; y++) {
                    for (let x = 0; x < baseMap[0].length; x++) {
                        const baseTile = baseMap[y][x];
                        const currentTile = map3D[z]?.[y]?.[x];

                        if (z === 0 && baseTile === null) {
                            map3D[z][y][x] = "floor-water";
                            waterTilesAdded++;
                        } else if (z > 0 && z <= currentWaterLevel) {
                            if (baseTile === null || (z > 1 && map3D[z - 1]?.[y]?.[x] === "floor-water")) {
                                if (currentTile !== "floor-water") {
                                    map3D[z][y][x] = "floor-water";
                                    waterTilesAdded++;
                                }
                            }
                        } else if (z > currentWaterLevel && currentTile === "floor-water") {
                            map3D[z][y][x] = null;
                            waterTilesRemoved++;
                        }
                    }
                }
            }

            this.allMaps[mapKey] = JSON.parse(JSON.stringify(map3D));
        });

        this.activeMap = this.allMaps[this.indexMap];
    }
    drawActiveMap(){
        const visibleRange = getVisibleIsometricRange()
      // Draw MAP
      for (let z = Math.max(visibleRange.minZ,0); z < Math.min(visibleRange.maxZ,this.getActiveMap().length-1); z++) {
      for (let y = Math.max(visibleRange.minY,0); y < Math.min(visibleRange.maxY,this.getActiveMap()[z].length-1); y++) {
      for (let x = Math.max(visibleRange.minX,0); x < Math.min(visibleRange.maxX,this.getActiveMap()[z][x].length-1); x++) {
        if(userSelection.selectedTile!==null && userSelection.selectedTile.x===x&& userSelection.selectedTile.y===y && userSelection.selectedTile.z===z)
            userSelection.drawSelectionPart1()
          const objectId:string|null = this.getActiveMap()[z][y][x]
          if(!objectId)continue
          if(objectId !== null){
            const [type,spriteSelected] = objectId.split("-")
            if(type==="floor"){
            //WATER OR GROUND
              const entity:MovingObject ={
                floorType:null,
                type:"floor",
                size:{width:1,length:1},
                id:JSON.stringify({type:"floor",x,y,z}),
                lastPosition:{x,y,z},
                position:{x,y,z},
                orientation:"SW",
                info:null,
                spriteSelected:spriteSelected,
              }
              drawObject(entity);
            }
        }
        }}}
    }
    setMap(mapId: string) {
        if (this.allMaps[mapId]) {
            this.indexMap = mapId;
            this.activeMap = this.allMaps[this.indexMap];
            return this.activeMap;
        } else {
            console.error(`Mapa no encontrado: ${mapId}`);
            return this.activeMap;
        }
    }
}
export const mapAdministrator = MapAdministrator.instance;
