import { groundLevel, maxZLevel, getWaterLevel } from "../../data/Zlevel";
import { mapAdministrator } from "../isometric/singletons/mapAdministrator";
import { ObjAdministrator } from "../isometric/singletons/objectAdministrator";

import { userSelection } from "../isometric/singletons/UserSelection";
import { isoPosition, MovingObject } from "../isometric/types";
import { isoSort, screenToIsometric } from "./isometricTools";


function checkSelectionForObjects(screen:{x:number,y:number}){
    const possiblesIso:isoPosition[] = screenToIsometric(screen,maxZLevel)
    console.log(possiblesIso[getWaterLevel()])
    let foundObjects: MovingObject[] = [];

    for (const entity of Object.values(ObjAdministrator.totalObj)) {
        const obj_base_z = entity.position.z-1;
        const obj_height = entity.size.height || 1;
        const obj_top_z = obj_base_z + obj_height ;

        let min_iso_x: number, max_iso_x: number, min_iso_y: number, max_iso_y: number;

        switch (entity.orientation) {
            case "NW": 
                min_iso_x = entity.position.x -(entity.size.length - 1);
                max_iso_x = entity.position.x;
                min_iso_y = entity.position.y -( entity.size.width - 1);
                max_iso_y = entity.position.y ;
                break;
            case "NE": 
                min_iso_x= entity.position.x - (entity.size.width - 1)
                max_iso_x = entity.position.x 
                min_iso_y = entity.position.y- (entity.size.length - 1);
                max_iso_y = entity.position.y
                break;
            case "SE": 
                min_iso_x = entity.position.x ;
                max_iso_x = entity.position.x + (entity.size.length - 1);
                min_iso_y = entity.position.y;
                max_iso_y = entity.position.y + (entity.size.width - 1);
                break;
            case "SW": 
                min_iso_x = entity.position.x ;
                max_iso_x = entity.position.x + (entity.size.width - 1);
                min_iso_y = entity.position.y;
                max_iso_y = entity.position.y + (entity.size.length - 1);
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
                console.log(clicked_tile_at_checkLevel)
                const click_x = clicked_tile_at_checkLevel.x;
                const click_y = clicked_tile_at_checkLevel.y;

                // Comprobar si el clic (proyectado a checkLevel) está dentro de la huella XY del objeto
                // console.log("min_iso_x, click_x,max_iso_x")
                // console.log(min_iso_x, click_y,max_iso_x)
                // console.log("min_iso_y, click_y,max_iso_y")
                // console.log(min_iso_y, click_y,max_iso_y)
                if (
                    click_x >= min_iso_x && click_x <= max_iso_x &&
                    click_y >= min_iso_y && click_y <= max_iso_y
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
        // isoSort(..., true) ordena por Z descendente, luego Y descendente, luego X descendente.
        const sortedFoundObjects = Object.values(isoSort(
            foundObjects.reduce((acc, obj) => {
                acc[obj.id] = obj;
                return acc;
            }, {} as Record<string, MovingObject>),
            true // true para inverso (Z más alto primero)
        ));

        console.log(`Object selected: ${sortedFoundObjects[0].id}`, sortedFoundObjects[0]);
        userSelection.setObject(sortedFoundObjects[0].id);
        return true
    }else{
        console.log("No object selected");
        userSelection.setObject(null)
        return false
    }
}
export function getFirstZFromMap(screen:{x:number,y:number}){
    let a = screenToIsometric(screen,maxZLevel)
    
    if(!checkSelectionForObjects(screen)){
         let possiblesIso = screenToIsometric(screen,maxZLevel)
        // console.log(possiblesIso)
        let checkLevel = getWaterLevel()
        //        userSelection.setSelectedTile({x:possiblesIso[checkLevel+1].x,y:possiblesIso[checkLevel+1].y,z:checkLevel+1})
        if(possiblesIso === undefined) return null
        checkLevel = groundLevel
        if(        
            mapAdministrator.getActiveMap()[checkLevel+1]?.length>=possiblesIso[checkLevel].y &&
            mapAdministrator.getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y]?.length>=possiblesIso[checkLevel].x   &&
            mapAdministrator.getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x] !== null &&
            mapAdministrator.getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x]?.split("-")[0] ==="floor" && 
            mapAdministrator.getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x]?.split("-")[0] !=="floor-water"
        ){
            userSelection.setSelectedTile({x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1})
        }
        checkLevel = getWaterLevel()
        if(
            mapAdministrator.getActiveMap()[checkLevel+1]?.length>=possiblesIso[checkLevel].y &&
            mapAdministrator.getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y]?.length>=possiblesIso[checkLevel].x  &&
            mapAdministrator.getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x] === "floor-water"
        ){
            let data = {x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1}
            userSelection.setSelectedTile({x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1})
            //let possibleObject:string|null = mapAdministrator.getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x]
            //userSelection.setObject(possibleObject)
        }
        userSelection.setObject(null)
        
        
    }
}