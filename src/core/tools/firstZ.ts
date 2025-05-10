import { groundLevel, waterLevel } from "../../data/Zlevel";
import { getActiveMap } from "../isometric/map";
import { setSelectedTile } from "../isometric/selectedTile";
import { setLogData } from "../menu/menu";
import { screenToIsoMultipleZ } from "./screenToIso";

export function getFistZFromMap(screen:{x:number,y:number}){
    let possiblesIso = screenToIsoMultipleZ(screen)

    let checkLevel:number = groundLevel
    if(
        getActiveMap()[checkLevel+1]?.length>=possiblesIso[checkLevel].y &&
        getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y]?.length>=possiblesIso[checkLevel].x  &&
        getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x] === "ground"
    ){
        setSelectedTile({x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1})
        setLogData({x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1})
        return null
    }
    checkLevel = waterLevel
    if(
        getActiveMap()[checkLevel+1]?.length>=possiblesIso[checkLevel].y &&
        getActiveMap()[checkLevel+1][possiblesIso[checkLevel].y]?.length>=possiblesIso[checkLevel].x  &&
        getActiveMap()[checkLevel][possiblesIso[checkLevel].y][possiblesIso[checkLevel].x] === "water"
    ){
        let data = {x:possiblesIso[checkLevel].x,y:possiblesIso[checkLevel].y,z:checkLevel+1}
        setSelectedTile(data)
        setLogData(data)
        return null
    }
}