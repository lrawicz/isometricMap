import { groundLevel, waterLevel } from "../../data/Zlevel";
import { mapAdministrator } from "../isometric/mapAdministrator";
import { setSelectedTile } from "../isometric/selectedTile";
import { setLogData } from "../menu/menu";
import { followObject } from "./followObject";
import { screenToIsoMultipleZ } from "./screenToIso";

export function getFistZFromMap(screen:{x:number,y:number}){
    let possiblesIso = screenToIsoMultipleZ(screen)

    let checkLevel:number = groundLevel
    if(        
        mapAdministrator.getActiveMap()[checkLevel+1]?.length>=possiblesIso[checkLevel].y &&
        mapAdministrator.getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y]?.length>=possiblesIso[checkLevel].x  &&
        mapAdministrator.getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x] === "ground"
    ){
        setSelectedTile({x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1})
        setLogData({x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1})
        return null
    }
    checkLevel = waterLevel
    if(
        mapAdministrator.getActiveMap()[checkLevel+1]?.length>=possiblesIso[checkLevel].y &&
        mapAdministrator.getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y]?.length>=possiblesIso[checkLevel].x  &&
        mapAdministrator.getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x] === "water"
    ){
        let data = {x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1}
        setSelectedTile(data)
        setLogData(data)
        let possibleObject:string|null = mapAdministrator.getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x]
        followObject.setObject(possibleObject)
        return null
    }
}