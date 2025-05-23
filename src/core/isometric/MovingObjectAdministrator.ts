import axios from "../../../node_modules/axios/index";
import { groundLevel, waterLevel } from "../../data/Zlevel";
import { drawSprite1x1_real, Position, Size } from "./draw";
import { map3D, mapAdministrator } from "./mapAdministrator";

import { carJSON } from "../../jsonData/car";
import { boatJSON } from "../../jsonData/boat";
import { SpriteJSONData } from "../../jsonData/interface";
export interface MovingObject{
    size:Size
    position:Position
    lastPosition:Position
    id:string
    spriteJSON:SpriteJSONData
    type:string
    groundType:"ground"|"water"
    orientation:"NW"|"NE"|"SW"|"SE"
    srpiteToDraw:String
}
class MovingObjectAdministrator{
    url= "localhost:3000"
    objectJSONData:Record<string,SpriteJSONData> = {}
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
    async loadSpriteSheets(): Promise<boolean> {
        this.objectJSONData = { 
            car: carJSON, 
            boat: boatJSON 
        };
      
        await Promise.all(
          Object.entries(this.objectJSONData).map(([key, entity]:[string,any]) => {
            return new Promise<void>((resolve, reject) => {
              const img = new Image();
      
              // --- Registrar handlers *antes* de fijar `src`
              img.onload  = () => resolve();
              img.onerror = () =>
                reject(new Error(`No se pudo cargar la imagen: ${entity.spriteSheetSrc}`));
      
              // Si ya estaba en caché (`img.complete === true`) resolvemos al toque
              if (img.complete) {
                // Da un tick para ser coherentes con las promesas asíncronas
                queueMicrotask(resolve);
              }
              // Ahora sí: disparar la descarga
              img.src = entity.spriteSheetSrc;

              this.objectJSONData[key].img = img;
            });
          })
        );
      
        return true;
      }
    testLoading(){
        drawSprite1x1_real({x:39,y:39,z:5},"NW",this.objectJSONData["car"].img,this.objectJSONData["car"].img)
    }
    async fetch():Promise<null>{
        try{
            let result:any =  await axios.get(`http://localhost:3000/map/${mapAdministrator.indexMap}`)
            this._totalMovObj = Object
                                    .entries(result.data.boats)
                                    .map((data:[string,any])=>{
                //const lastPosition = JSON.parse(JSON.stringify(MovObjAdministrator._totalMovObj[data[1].id].position))
                return {...data[1],
                    orientation:"NW",
                    position:{x:data[1].position.x+20,y:data[1].position.y},
                    spriteJSON:this.objectJSONData[data[1].type],
                    //lastPosition,
                }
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
        
        
        const map:map3D = mapAdministrator.getActiveMap_withoutObjects()
        Object.entries(this._totalMovObj).map((value:[string,MovingObject],index:number)=>{
            const movObj:MovingObject = value[1]
            let z = movObj.groundType==="ground"?groundLevel:
                    movObj.groundType==="water"?waterLevel:
                    0
            z++; // Visual layer is one above the ground/water level
            movObj.position.z = z; // Store the calculated Z in the object's position
            if (map.length>z && map[z].length>movObj.position.y && map[z][movObj.position.y].length> movObj.position.x){
                map[z][movObj.position.y][movObj.position.x] = movObj.id
            }
        })
        //console.log(map[waterLevel+1])
        mapAdministrator.setActiveMap([...map])
    }
    getAllMovingObjects(){
        return this._totalMovObj
    }
}
export const MovObjAdministrator = MovingObjectAdministrator.instance;
