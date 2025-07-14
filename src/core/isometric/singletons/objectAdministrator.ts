import axios from "../../../../node_modules/axios/index";
import { mapAdministrator } from "./mapAdministrator";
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
import { drawObject } from "../draw/drawObject";
import { montacargasSpriteSheetJSON } from "../../../spritesheetJson/montacargas";

import { selectionSpriteSheetJSON } from "../../../spritesheetJson/selection";
import { globalConfig } from "../../../globalConfig";
import { getVisibleIsometricRange, isoQuickSort } from "../../tools/isometricTools";
import { gruaSpriteSheetJSON } from "../../../spritesheetJson/grua";
import { barreraSpriteSheetJSON } from "../../../spritesheetJson/barrera";
import { casitaSpriteSheetJSON } from "../../../spritesheetJson/casita";
import { weatherInfo_visualizer } from "../../../ui/JSONVisualizer2/JSONVisualizer2";
import { generalStaticItems } from "../../../data/maps/general/generalStaticItems";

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
        general:generalStaticItems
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
            grua:gruaSpriteSheetJSON,
            barrera:barreraSpriteSheetJSON,
            casita:casitaSpriteSheetJSON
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
            //await this.fetchClima() // REMOVER COMENTARIO
            let result:any =  await axios.get(`${globalConfig.apiUrl}/map/${mapAdministrator.indexMap}`) 
            this.totalObj = Object.values(result.data.dynamicObjects).map((item:any)=>{
                  return {
                    ...item,
                    position:{
                      ...item.positionFromServer, // carga primero la posicion del server
                      ...this.totalObj[item.id]?.position??null  // si ya tiene una posicion en el front la sobreescribe
                    },
                    rotation:{
                      ...item.rotationFromServer, // carga primero la posicion del server
                      ...this.totalObj[item.id]?.rotation??null  // si ya tiene una posicion en el front la sobreescribe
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
        this.totalObj = {
          ...this.totalObj,
          ...this.staticObjects[mapAdministrator.indexMap]
        }
        this.addZLevelToObjects()
        return null
    }
    async fetchClima():Promise<null>{
      try{
        const result:any =  await axios.get(`${globalConfig.apiUrl}/clima`) 
        weatherInfo_visualizer.visualize(result.data)
      }catch(e){
        console.log(e)
      }
      return null
    }
    addZLevelToObjects(){
        Object.entries(this.totalObj).map((value:[string,DynamicObject],index:number)=>{
            const movObj:DynamicObject = value[1]
            let z = movObj.positionFromServer.z
        })
    }
    getAllMovingObjects(){
        return this.totalObj
    }
    calculateRotation(entity:DynamicObject){
      if(!entity.rotationFromServer) return;
      if(!entity.rotation){
        console.log("hola")
        entity.rotation = {...entity.rotationFromServer}
        return;
      }
      const sentidoHorario =  (360+entity.rotationFromServer.value - entity.rotation.value ) % 360
      const sentidoAntihorario =  (360+entity.rotation.value - entity.rotationFromServer.value ) % 360
      if(entity.rotationFromServer.value !== 135){

        // console.log("sentidoHorario,sentidoAntihorario")
        // console.log(entity.rotation.value,entity.rotationFromServer.value)
        // console.log(sentidoHorario,sentidoAntihorario)
      }
            entity.rotation.value +=(sentidoHorario<sentidoAntihorario)?
                                    sentidoHorario/ (globalConfig.FPS*1/2):
                                    -sentidoAntihorario/ (globalConfig.FPS*1/2)    
    }
    calculatePosition(entity:DynamicObject){
      const vectors:("x"|"y"|"z")[] = ["x","y","z"]
        vectors.map(vector=>{
          const diff = Math.abs(entity.position[vector]-entity.positionFromServer[vector])/ (globalConfig.FPS*1/2)
          entity.position[vector] += entity.position[vector]>= entity.positionFromServer[vector]?-diff :diff
        })
    }
    calculateFlowPosition(entity:DynamicObject){
      //re set position for flow movement
      this.calculatePosition(entity)
      this.calculateRotation(entity)
    }
    drawObjects(){
      Object.values(this.totalObj).map((entity:DynamicObject)=>{
        this.calculateFlowPosition(entity)
        entity.sorting =
                        + (entity.position.superZ||0) *10000
                        + entity.position.z            *1000 
                        + (entity.position.subZ||0)     *100
                        + (entity.position.x)           * 10
                        + (entity.position.y)           *  1
      })
      const sorted = isoQuickSort(Object.values(this.totalObj))
      const visibleRange = getVisibleIsometricRange(8)

      for (const element of sorted) {
        if  ( (element.position.z<visibleRange.minZ || element.position.z>visibleRange.maxZ) ||
              (element.position.y<visibleRange.minY || element.position.y>visibleRange.maxY) ||
              (element.position.x<visibleRange.minX || element.position.x>visibleRange.maxX)
            ) continue // no dibujar si el objeto se encuentra fuera del campo de vision
        drawObject(element)
      }
    }
}
export const ObjAdministrator = objectAdministrator.instance;
