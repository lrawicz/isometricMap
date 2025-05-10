import axios from "../../../node_modules/axios/index";
import { map01 } from "../../data/maps/map01";
import { groundLevel, waterLevel } from "../../data/Zlevel";
import { Position, Size } from "./draw";
import { map3D, mapAdministrator } from "./mapAdministrator";
import { tiles } from "./tileset";

export interface MovingObject{
    size:Size
    position:Position
    id:string
    type:string
    groundType:"ground"|"water"
    orientation:"NW"|"NE"|"SW"|"SE"
    tileNW:HTMLImageElement
    tileSE:HTMLImageElement
}
class MovingObjectAdministrator{
    url= "localhost:3000"
    private _totalMovObj:Record<string,MovingObject> = {}
    private static _instance: MovingObjectAdministrator | null = null;
    public static get instance(): MovingObjectAdministrator {
        if (this._instance === null) {
          this._instance = new MovingObjectAdministrator();
        }
        return this._instance;
      }
    constructor(){

    }
    async fetch():Promise<null>{
        try{
            let result:any =  await axios.get(`http://localhost:3000/map/${mapAdministrator.indexMap}`)
            this._totalMovObj = Object.entries(result.data.boats).map((data:[string,any])=>{
                return {...data[1],
                    orientation:"NW",
                    tileNW:tiles.boatNW,
                    tileSE:tiles.boatSE,
                    position:{x:data[1].position.x+20,y:data[1].position.y},
                }
                //size:{width:1,height:1}
            }).reduce((prev:Record<string,MovingObject>,current:MovingObject)=>{
                prev[current.id] = current
                return prev
            },{})
        }catch(e){
            console.log(e)
        }
        return null
    }
    loadEntitiesAtActiveMap(){
        
        
        //const map:map3D = mapAdministrator.getActiveMap_withoutObjects()
        const map:map3D = mapAdministrator.generateMapWithZ(JSON.parse(JSON.stringify(map01)))
        Object.entries(this._totalMovObj).map((value:[string,MovingObject],index:number)=>{
            const movObj:MovingObject = value[1]
            let z = movObj.groundType==="ground"?groundLevel:
                    movObj.groundType==="water"?waterLevel:
                    0
            z++
            map[z][movObj.position.y][movObj.position.x] = movObj.id
        })
        //console.log(map[waterLevel+1])
        mapAdministrator.setActiveMap(map)
    }
    getAllMovingObjects(){
        return this._totalMovObj
    }
}
export const MovObjAdministrator = MovingObjectAdministrator.instance;
