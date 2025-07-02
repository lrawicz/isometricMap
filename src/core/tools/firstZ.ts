import { groundLevel, maxZLevel, getWaterLevel } from "../../data/Zlevel";
import { mapAdministrator } from "../isometric/singletons/mapAdministrator";
import { ObjAdministrator } from "../isometric/singletons/objectAdministrator";

import { userSelection } from "../isometric/singletons/UserSelection";
import { isoPosition, DynamicObject } from "../isometric/interfaces";
import { isoQuickSort, screenToIsometric } from "./isometricTools";
import { objectInfo_visualizer } from "../../ui/JSONVisualizer2/JSONVisualizer2";


function checkSelectionForObjects(screen:{x:number,y:number}){
    const possiblesIso:isoPosition[] = screenToIsometric(screen,maxZLevel)
    let foundObjects: DynamicObject[] = [];

    for (const entity of Object.values(ObjAdministrator.totalObj)) {
        if(entity.nonInteractive ===true) continue // filtrar las entidades no interactivas
        const obj_base_z = entity.position.z-1;
        const obj_height = entity.size.height || 1;
        const obj_top_z = obj_base_z + obj_height ;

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

        // Iterar a través de los niveles Z relevantes para el clic en pantalla
        for (let checkLevel = 0; checkLevel <= maxZLevel; checkLevel++) {
            // ¿Está el objeto presente en este checkLevel?
            if (checkLevel >= obj_base_z && checkLevel <= obj_top_z) {
                const clicked_tile_at_checkLevel = possiblesIso[checkLevel];
                if (!clicked_tile_at_checkLevel) continue;
                const click_x = clicked_tile_at_checkLevel.x;
                const click_y = clicked_tile_at_checkLevel.y;
                    
                if (
                    min_iso_x <= click_x  && click_x < max_iso_x &&
                    min_iso_y <= click_y&& click_y < max_iso_y
                ) {
                    console.log("found entitity!!!")
                    foundObjects.push(entity);
                    // Una vez que encontramos este objeto, no necesitamos seguir revisando más niveles Z para él.
                    // Pasamos al siguiente objeto.
                    break;
                }
            }
        }
    }

    if (foundObjects.length > 0) {
        // Ordenar los objetos encontrados para seleccionar el que está visualmente "más arriba" o "más cerca".
        const sortedFoundObjects = isoQuickSort(foundObjects)
        console.log(`Object selected: ${sortedFoundObjects[0].id}`, sortedFoundObjects[0]);
        userSelection.setObject(sortedFoundObjects[0]);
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
        if(        
            mapAdministrator.getActiveMap()[checkLevel+1]?.length>=possiblesIso[checkLevel].y &&
            mapAdministrator.getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y]?.length>=possiblesIso[checkLevel].x   &&
            mapAdministrator.getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x] !== null &&
            mapAdministrator.getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x]?.split("-")[0] ==="floor" && 
            mapAdministrator.getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x]?.split("-")[0] !=="floor-water"
        ){
            userSelection.setSelectedTile({
                x:possiblesIso[checkLevel].x+0.5,
                y:possiblesIso[checkLevel].y+0.5,
                z:checkLevel+1})
                return checkLevel+1
        }
        checkLevel = getWaterLevel()
        if(
            mapAdministrator.getActiveMap()[checkLevel+1]?.length>=possiblesIso[checkLevel].y &&
            mapAdministrator.getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y]?.length>=possiblesIso[checkLevel].x  &&
            mapAdministrator.getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x] === "floor-water"
        ){
            let data = {x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1}
            userSelection.setSelectedTile({
                x:possiblesIso[checkLevel].x+0.5,
                y:possiblesIso[checkLevel].y+0.5,
                z:checkLevel+1}
                
            )
            return checkLevel+1
        }
        userSelection.setObject(null)
        userSelection.selection = null
        objectInfo_visualizer.visualize({})
        
        
    }
}