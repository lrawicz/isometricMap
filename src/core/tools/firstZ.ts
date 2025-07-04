import { groundLevel, maxZLevel, getWaterLevel } from "../../data/Zlevel";
import { mapAdministrator } from "../isometric/singletons/mapAdministrator";
import { ObjAdministrator } from "../isometric/singletons/objectAdministrator";

import { userSelection } from "../isometric/singletons/UserSelection";
import { isoPosition, DynamicObject } from "../isometric/interfaces";
import { isoQuickSort, screenToIsometric} from "./isometricTools";
import { objectInfo_visualizer } from "../../ui/JSONVisualizer2/JSONVisualizer2";


function checkSelectionForObjects(screen:{x:number,y:number}){
    const zSteps = 0.1 //valor entre 0.00001 y 1 (basicamente %)
    
    
    const possiblesIso:isoPosition[] = screenToIsometric(screen,maxZLevel,zSteps)
    let foundObjects: DynamicObject[] = [];
    const allInteractiveObjects_array  = Object.values(ObjAdministrator.totalObj).filter((item:DynamicObject)=>(!item.nonInteractive))

    for (const entity of allInteractiveObjects_array) {
        const obj_height = entity.size.height || 1;
        const obj_base_z = entity.position.z-1
        const obj_top_z = obj_base_z + obj_height;
        let min_iso_x: number, max_iso_x: number, min_iso_y: number, max_iso_y: number;
        switch (entity.orientation) {
            case "NW": 
                min_iso_x = entity.position.x - (entity.size.length/2 );;
                max_iso_x = entity.position.x + (entity.size.length/2 );
                min_iso_y = entity.position.y - ( entity.size.width/2 );;
                max_iso_y = entity.position.y + ( entity.size.width/2 );
                break;
            case "NE": 
                min_iso_x = entity.position.x - (entity.size.width/2 )
                max_iso_x = entity.position.x + (entity.size.width/2 )
                min_iso_y = entity.position.y - (entity.size.length/2 );
                max_iso_y = entity.position.y + (entity.size.length/2 );
                break;
            case "SE": 
                min_iso_x = entity.position.x - (entity.size.length/2 );;
                max_iso_x = entity.position.x + (entity.size.length/2 );
                min_iso_y = entity.position.y - (entity.size.width/2 );;
                max_iso_y = entity.position.y + (entity.size.width/2 );
                break;
            case "SW": 
                min_iso_x = entity.position.x - (entity.size.width/2 );
                max_iso_x = entity.position.x + (entity.size.width/2 );
                min_iso_y = entity.position.y - (entity.size.length/2 );
                max_iso_y = entity.position.y + (entity.size.length/2 );
                break;
            default:
                console.warn(`Unknown orientation: ${entity.orientation} for entity ${entity.id}`);
                continue; // Skip this entity
        }
        const sub_possibleIso = possiblesIso
                                .filter((item:isoPosition)=>item.z>=obj_base_z && item.z<=obj_top_z)

        for (let index = 0; index < sub_possibleIso.length; index++) {
            const actualIso = sub_possibleIso[index];
            if(actualIso.x>=min_iso_x && actualIso.x<=max_iso_x && actualIso.y>=min_iso_y && actualIso.y<=max_iso_y){
                foundObjects.push(entity);
                continue;
            }
        }
    }

    if (foundObjects.length > 0) {
        // Ordenar los objetos encontrados para seleccionar el que está visualmente "más arriba" o "más cerca".
        const sortedFoundObjects = isoQuickSort(foundObjects)
        console.log(`Object selected: ${sortedFoundObjects[sortedFoundObjects.length-1].id}`, sortedFoundObjects[sortedFoundObjects.length-1]);
        userSelection.setObject(sortedFoundObjects[sortedFoundObjects.length-1]);
        return true
    }else{
        console.log("No object selected");
        userSelection.setObject(null)
        return false
    }
}
export function getFirstZFromMap(screen:{x:number,y:number}){
    if(!checkSelectionForObjects(screen)){
        const possiblesIso = screenToIsometric(screen,maxZLevel)
        if(possiblesIso === undefined) return null

        let checkLevel:number = 0
        checkLevel = groundLevel
        let y = Math.floor(possiblesIso[checkLevel].y)
        let x = Math.floor(possiblesIso[checkLevel].x)
        if(        
            mapAdministrator.getActiveMap()[checkLevel+1]?.length>=y &&
            mapAdministrator.getActiveMap()[checkLevel+1][y]?.length>=x   &&
            mapAdministrator.getActiveMap()[checkLevel][y][x] !== null &&
            mapAdministrator.getActiveMap()[checkLevel][y][x]?.split("-")[0] ==="floor" && 
            mapAdministrator.getActiveMap()[checkLevel][y][x]?.split("-")[0] !=="floor-water"
        ){
            userSelection.setSelectedTile({
                x:x+0.5,
                y:y+0.5,
                z:checkLevel+1})
                return checkLevel+1
        }



        checkLevel = getWaterLevel()
        y = Math.floor(possiblesIso[checkLevel].y)
        x = Math.floor(possiblesIso[checkLevel].x)
        if(
            mapAdministrator.getActiveMap()[checkLevel+1]?.length>=y &&
            mapAdministrator.getActiveMap()[checkLevel+1][y]?.length>=x  &&
            mapAdministrator.getActiveMap()[checkLevel][y][x] === "floor-water"
        ){
            userSelection.setSelectedTile({
                x:x+0.5,
                y:y+0.5,
                z:checkLevel+1}
                
            )
            return checkLevel+1
        }
        userSelection.setObject(null)
        userSelection.selection = null
        objectInfo_visualizer.visualize({})
        
        
    }
}