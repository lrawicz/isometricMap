import { groundLevel, getWaterLevel } from "../../data/Zlevel"
import { MovObjAdministrator } from "./MovingObjectAdministrator"
import { setLogData } from "../menu/menu"
import { tiles } from "./tileset"
import { drawSelection_part2 } from "./drawObjects/Done/drawSelection"
import { isoPosition } from "./types"

class UserSelection{
    private static _instance:UserSelection|null = null
    movObject:string|null = null
    selectedTile:isoPosition|null = null
    setObject(MovingObjectId:string|null){
        if(!MovingObjectId) {
            this.movObject = null
            return null
        }else{
            this.movObject = MovingObjectId    
        }
        0
    }
    
    public static get instance(): UserSelection {
        if (this._instance === null) {
          this._instance = new UserSelection();
        }
        return this._instance;
      }
    
    follow(){
        if(!this.movObject) return null
            let movObj = MovObjAdministrator.getAllMovingObjects()[this.movObject]
            const x:number = movObj.position.x||0
            const y:number = movObj.position.y||0
            let z = movObj.floorType !=="water"?groundLevel:getWaterLevel()
            z++
            //console.log({x,y,z})
            setLogData({x,y,z})
            this.setSelectedTile({x,y,z})
    }
    drawSelectionPart1(){
        
    }
    drawSelectionPart2(){
        if(this.selectedTile===undefined) return null
        if(!this.selectedTile) return null
        drawSelection_part2(this.selectedTile,tiles.star,tiles.star)
    }
    setSelectedTile(newData:isoPosition|null){
        this.selectedTile = newData
    }
}
export const userSelection = UserSelection.instance