import { tiles } from "../core/isometric/tileset"

type entitiyTypes= {
    uuid:string
    destinyPosition:{x:number,y:number}
    actualPosition:{x:number,y:number}
    tileSE:HTMLImageElement
    tileNW:HTMLImageElement
    orientation:"NW"|"NE"|"SW"|"SE"
    groundType:"water"|"ground"
}

class entitiesAdministrator{
    entities:Record<string,entitiyTypes> = {}
    mapIndex:number = 0
    constructor(mapIndex:number){
        this.mapIndex = mapIndex
    }
    addOrEditEntity(newEntity:entitiyTypes){
        if(this.entities[newEntity.uuid] === undefined){
            this.entities[newEntity.uuid] = newEntity
            return null
        }
        this.entities[newEntity.uuid].orientation = newEntity.orientation
        this.entities[newEntity.uuid].destinyPosition = newEntity.destinyPosition
    }
    removeEntity(uuid:string){
        delete this.entities[uuid]
    }
}
let lancha:Partial<entitiyTypes>={
    tileNW:tiles.yatchNW,
    tileSE:tiles.yatchSE
}