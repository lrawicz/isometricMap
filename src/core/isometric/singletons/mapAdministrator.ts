import { all2DMaps } from "../../../data/maps/allmaps"
import { groundLevel, maxZLevel, getWaterLevel, registerWaterLevelCallback } from "../../../data/Zlevel"
import { drawObject } from "../drawObjects/drawObject"
import { ObjAdministrator } from "./objectAdministrator"
import { DynamicObject } from "../interfaces"
import { userSelection } from "./UserSelection"
import { getVisibleIsometricRange } from "../../tools/isometricTools"
import { camera, scale, setScale } from "../camera"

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
        this.setMap(this.indexMap)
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
            for (let z = 0; z <= groundLevel; z++) {
            for (let y = 0; y < baseMap.length; y++) {
            for (let x = 0; x < baseMap[0].length; x++) {
                if(["floor-water",null].includes(map3D[z][y][x])){
                    map3D[z][y][x] = z<=currentWaterLevel ? "floor-water":null
                }
            }}}
            this.allMaps[mapKey] = JSON.parse(JSON.stringify(map3D));
        });

        this.activeMap = this.allMaps[this.indexMap];
        ObjAdministrator.addZLevelToObjects()

    }
    drawActiveMap(){
        const visibleRange = getVisibleIsometricRange()
        // Draw MAP
        for (let z = visibleRange.minZ; z <= visibleRange.maxZ; z++) {
        for (let y = visibleRange.minY; y <= visibleRange.maxY; y++) {
        for (let x = visibleRange.minX; x <= visibleRange.maxX; x++) {
        if(userSelection.selectedTile!==null && userSelection.selectedTile.x===x&& userSelection.selectedTile.y===y && userSelection.selectedTile.z===z)
            userSelection.drawSelectionPart1()
            const objectId:string|null = this.getActiveMap()[z][y][x]
            if(!objectId)continue
            if(objectId !== null){
            const [type,spriteSelected] = objectId.split("-")
            if(type==="floor"){
            //WATER OR GROUND
                const entity:DynamicObject ={
                floorType:null,
                type:"floor",
                size:{width:1,length:1},
                id:JSON.stringify({type:"floor",x,y,z}),
                position:{x,y,z},
                positionFromServer:{x,y,z},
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
        console.log("HOLA")
        userSelection.setObject(null)
        if (this.allMaps[mapId]) {
            this.indexMap = mapId;
            this.activeMap = this.allMaps[this.indexMap];
        } else {
            console.error(`Mapa no encontrado: ${mapId}`);
        }
        switch(mapId){
            case "casita":
                camera.x = -765.8
                camera.y = -80.5
                setScale(0.34)
            break;
            case "boats01":
                camera.x = -742.6
                camera.y = -106.09
                setScale(0.1)
            break;
            case "carbon":
                camera.x = -981.6
                camera.y = -146.7
                setScale(0.22)
            break;
            case "wood":
                camera.x = -950.4
                camera.y = -49.8
                setScale(0.22)
                break;
            case "containers":
                camera.x = -718.4
                camera.y = -32.8
                setScale(0.22)
            break;
            case "parking":
                camera.x = -856
                camera.y = -101.7
                setScale(0.34)
            break;
        }
        ObjAdministrator.fetch()

    }
}
export const mapAdministrator = MapAdministrator.instance;
