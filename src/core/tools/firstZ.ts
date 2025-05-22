import { groundLevel, waterLevel } from "../../data/Zlevel";
import { mapAdministrator } from "../isometric/mapAdministrator";
import { setLogData } from "../menu/menu";
import { userSelection } from "../isometric/UserSelection";
import { screenToIsoMultipleZ } from "./screenToIso";

export function getFistZFromMap(screen:{x:number,y:number}){
    let possiblesIso = screenToIsoMultipleZ(screen)
    let checkLevel = waterLevel
    userSelection.setSelectedTile({x:possiblesIso[checkLevel+1].x,y:possiblesIso[checkLevel+1].y,z:checkLevel+1})
    return null
    if(possiblesIso === undefined) return null
    checkLevel = groundLevel
    if(        
        mapAdministrator.getActiveMap()[checkLevel+1]?.length>=possiblesIso[checkLevel].y &&
        mapAdministrator.getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y]?.length>=possiblesIso[checkLevel].x  &&
        mapAdministrator.getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x] === "ground"
    ){
        userSelection.setSelectedTile({x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1})
        return null
    }
    checkLevel = waterLevel
    if(
        mapAdministrator.getActiveMap()[checkLevel+1]?.length>=possiblesIso[checkLevel].y &&
        mapAdministrator.getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y]?.length>=possiblesIso[checkLevel].x  &&
        mapAdministrator.getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x] === "water"
    ){
        let data = {x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1}
        userSelection.setSelectedTile({x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1})
        let possibleObject:string|null = mapAdministrator.getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x]
        userSelection.setObject(possibleObject)
        return null
    }
}