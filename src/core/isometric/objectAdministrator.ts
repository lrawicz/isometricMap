import axios from "../../../node_modules/axios/index";
import { groundLevel, getWaterLevel } from "../../data/Zlevel";
import { map3D, mapAdministrator } from "./mapAdministrator";
import {MovingObject} from "./types"
import { carSpriteSheetJSON } from "../../spritesheetJson/car";
import { SpriteJSONData } from "../../spritesheetJson/interface";
import { boatSpriteSheetJSON } from "../../spritesheetJson/boat";
import { floorSpriteSheetJSON } from "../../spritesheetJson/floor";
import { containerSpriteSheetJSON } from "../../spritesheetJson/containers";
import { sandSpriteSheetJSON } from "../../spritesheetJson/sand";
import { carbonSpriteSheetJSON } from "../../spritesheetJson/carbon";
import { woodSpriteSheetJSON } from "../../spritesheetJson/wood";
import { truckSpriteSheetJSON } from "../../spritesheetJson/truck";
import { boats01StaticItems } from "../../data/maps/boats01/boats01StaticItems";
import { boats02StaticItems } from "../../data/maps/boats02/boats02StaticItems";
import { carbonStaticItems } from "../../data/maps/carbon/carbonStaticItems";
import { casitaStaticItems } from "../../data/maps/casita/casitaStaticItems";
import { containersStaticItems } from "../../data/maps/containers/containersStaticItems";
import { parkingStaticItems } from "../../data/maps/parking/parkingStaticItems";
import { woodStaticItems } from "../../data/maps/wood/woodStaticItems";

class objectAdministrator{
  private static _instance: objectAdministrator | null = null;
  spriteSheetJSON:Record<string,SpriteJSONData> = {}
  totalObj:Record<string,MovingObject> = {}
  staticObjects:Record<string,any>= {}
    public static get instance(): objectAdministrator {
        if (this._instance === null) {
          this._instance = new objectAdministrator();
        }
        return this._instance;
      }
    constructor(){
      this.staticObjects={
        boats01Map:boats01StaticItems,
        boats02Map:boats02StaticItems,
        carbonMap:carbonStaticItems,
        casitaMap:casitaStaticItems,
        containersMap:containersStaticItems,
        parkingMap:parkingStaticItems,
        woodMap:woodStaticItems,
      }
    }
    async loadSpriteSheets(): Promise<boolean> {
        this.spriteSheetJSON = { 
            car: carSpriteSheetJSON, 
            boat: boatSpriteSheetJSON ,
            floor: floorSpriteSheetJSON,
            container: containerSpriteSheetJSON,
            sand: sandSpriteSheetJSON,
            carbon: carbonSpriteSheetJSON,
            wood: woodSpriteSheetJSON,
            truck: truckSpriteSheetJSON
        };
      
        await Promise.all(
          Object.entries(this.spriteSheetJSON).map(([key, entity]:[string,any]) => {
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

              this.spriteSheetJSON[key].img = img;
            });
          })
        );
      
        return true;
      }
    async fetch():Promise<null>{
        try{
            let result:any =  await axios.get(`http://localhost:3000/map/${mapAdministrator.indexMap}`)
            this.totalObj = Object
                                    .entries(result.data.boats)
                                    .map((data:[string,any])=>{
                //const lastPosition = JSON.parse(JSON.stringify(MovObjAdministrator._totalMovObj[data[1].id].position))
                return {...data[1],
                    //orientation:"NW",
                    position:{x:data[1].position.x+20,y:data[1].position.y},
                    spriteJSON:this.spriteSheetJSON[data[1].type],
                    spriteSelected:"base"
                    //lastPosition,
                }
            }).reduce((prev:Record<string,MovingObject>,current:MovingObject)=>{
                prev[current.id] = current
                return prev
            },{})
            
            Object.entries(this.staticObjects[mapAdministrator.indexMap]).map((data:[string,any])=>{
              this.totalObj[data[0]] = data[1]
            })
        }catch(e){
            console.log(e)
        }
        //this.loadEntitiesAtActiveMap()
        return null
    }
    loadEntitiesAtActiveMap(){
        
        
        const map:map3D = mapAdministrator.getActiveMap_withoutObjects()
        Object.entries(this.totalObj).map((value:[string,MovingObject],index:number)=>{
            const movObj:MovingObject = value[1]
            let z = movObj.floorType==="ground"?groundLevel:
                    movObj.floorType==="water"?getWaterLevel():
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
        return this.totalObj
    }
}
export const ObjAdministrator = objectAdministrator.instance;
