import { groundLevel, maxZLevel, getWaterLevel } from "../../data/Zlevel";
import { mapAdministrator } from "../isometric/mapAdministrator";

import { userSelection } from "../isometric/UserSelection";
import { screenToIsometric } from "./isometric_calculation";

export function getFirstZFromMap(screen:{x:number,y:number}){
    let possiblesIso = screenToIsometric(screen,maxZLevel)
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
        console.log("A")
        return null
    }
    checkLevel = getWaterLevel()
    if(
        mapAdministrator.getActiveMap()[checkLevel+1]?.length>=possiblesIso[checkLevel].y &&
        mapAdministrator.getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y]?.length>=possiblesIso[checkLevel].x  &&
        mapAdministrator.getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x] === "floor-water"
    ){
        let data = {x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1}
        userSelection.setSelectedTile({x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1})
        let possibleObject:string|null = mapAdministrator.getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x]
        console.log(possibleObject)
        userSelection.setObject(possibleObject)
        console.log("B")
        return null
    }
    userSelection.setObject(null)

}