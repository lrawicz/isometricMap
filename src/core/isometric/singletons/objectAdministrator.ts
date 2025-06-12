import axios from "../../../../node_modules/axios/index";
import { groundLevel, getWaterLevel } from "../../../data/Zlevel";
import { map3D, mapAdministrator } from "./mapAdministrator";
import {DynamicObject, SpriteJSONData} from "../interfaces"
import { carSpriteSheetJSON } from "../../../spritesheetJson/car";
import { boatSpriteSheetJSON } from "../../../spritesheetJson/boat";
import { floorSpriteSheetJSON } from "../../../spritesheetJson/floor";
import { containerSpriteSheetJSON } from "../../../spritesheetJson/containers";
import { sandSpriteSheetJSON } from "../../../spritesheetJson/sand";
import { carbonSpriteSheetJSON } from "../../../spritesheetJson/carbon";
import { woodSpriteSheetJSON } from "../../../spritesheetJson/wood";
import { truckSpriteSheetJSON } from "../../../spritesheetJson/truck";
import { boats01StaticItems } from "../../../data/maps/boats01/boats01StaticItems";
import { boats02StaticItems } from "../../../data/maps/boats02/boats02StaticItems";
import { carbonStaticItems } from "../../../data/maps/carbon/carbonStaticItems";
import { casitaStaticItems } from "../../../data/maps/casita/casitaStaticItems";
import { containersStaticItems } from "../../../data/maps/containers/containersStaticItems";
import { parkingStaticItems } from "../../../data/maps/parking/parkingStaticItems";
import { woodStaticItems } from "../../../data/maps/wood/woodStaticItems";
import { drawObject } from "../drawObjects/drawObject";
import { isoSort } from "../../tools/isometricTools";
import { montacargasSpriteSheetJSON } from "../../../spritesheetJson/montacargas";
import { selectionSpriteSheetJSON } from "../../../spritesheetJson/selection";
import { globalConfig } from "../../../globalConfig";

class objectAdministrator{
  private static _instance: objectAdministrator | null = null;
  spriteSheetJSON:Record<string,SpriteJSONData> = {}
  totalObj:Record<string,DynamicObject> = {}
  staticObjects:Record<string,any>= {}
    public static get instance(): objectAdministrator {
        if (this._instance === null) {
          this._instance = new objectAdministrator();
        }
        return this._instance;
      }
    constructor(){
      this.staticObjects={
        boats01:boats01StaticItems,
        boats02:boats02StaticItems,
        carbon:carbonStaticItems,
        casita:casitaStaticItems,
        containers:containersStaticItems,
        parking:parkingStaticItems,
        wood:woodStaticItems,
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
            truck: truckSpriteSheetJSON,
            montacargas: montacargasSpriteSheetJSON,
            selection: selectionSpriteSheetJSON,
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
            let result:any =  await axios.get(`${globalConfig.apiUrl}/map/${mapAdministrator.indexMap}`) 
            this.totalObj = Object.values(result.data.dynamicObjects).map((item:any)=>{
                  return {
                    ...item,
                    position:{
                      ...item.positionFromServer, // carga primero la posicion del server
                      ...this.totalObj[item.id]?.position??null  // si ya tiene una posicion en el front la sobreescribe
                    },
                  }
                  
            }).reduce((prev:Record<string,DynamicObject>,current:DynamicObject)=>{
              prev[current.id] = current
              return prev
            },{})
            
              //
        }catch(e){
            console.log(e)
        }
        this.addZLevelToObjects()
        return null
    }
    addZLevelToObjects(){
        Object.entries(this.totalObj).map((value:[string,DynamicObject],index:number)=>{
            const movObj:DynamicObject = value[1]
            let z = movObj.floorType==="ground"?groundLevel:
                    movObj.floorType==="water"?getWaterLevel():
                    0
            z++; // Visual layer is one above the ground/water level
            movObj.position.z = z; // Store the calculated Z in the object's position
        })
    }
    getAllMovingObjects(){
        return this.totalObj
    }
    drawObjects(){
      //recalculate position

      Object.values(this.totalObj).map((entity:DynamicObject)=>{
        //re set position for flow movement
        const diffX = Math.abs(entity.position.x-entity.positionFromServer.x)/ (globalConfig.FPS*1/2)
        const diffY = Math.abs(entity.position.y-entity.positionFromServer.y)/ (globalConfig.FPS*1/2)
        entity.position.x += entity.position.x>= entity.positionFromServer.x?-diffX :diffX 
        entity.position.y += (entity.position.y>= entity.positionFromServer.y)?-diffY :diffY

        entity.sorting =           entity.position.z *1000 
                        + (entity.position.superZ??0) *100
                        + (entity.position.y)         * 10
                        + (entity.position.x)         *  1
      })
      const sorted = quickSort(Object.values(this.totalObj))
      // .reduce((prev:Record<string,DynamicObject>,current:DynamicObject)=>{
      //   prev[current.id] = current
      //   return prev
      // },{})


      //const sortedObjects = Object.values(isoSort(this.totalObj))
      //console.log(sortedObjects)
      for (const element of sorted) {
        //console.log(element.id)
        drawObject(element)
      }
      //console.log("-------------")
    }
}
export const ObjAdministrator = objectAdministrator.instance;

const quickSort = (entities:DynamicObject[]):DynamicObject[] => {
  if (entities.length <= 1) return entities

  let pivot = entities[0];
  let leftArr = [];
  let rightArr = [];

  for (let i = 1; i < entities.length; i++) {
    if ((entities[i].sorting??0) < (pivot.sorting??0)) {
    leftArr.push(entities[i]);
    } else {
      rightArr.push(entities[i]);
    }
  }

  return [...quickSort(leftArr), pivot, ...quickSort(rightArr)];
};