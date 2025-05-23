import { groundLevel, waterLevel } from "../../data/Zlevel"
import { MovObjAdministrator } from "./MovingObjectAdministrator"
import { setLogData } from "../menu/menu"
import { drawSprite1x1_real, drawSquare, Position } from "./draw"
import { tiles } from "./tileset"

class UserSelection{
    private static _instance:UserSelection|null = null
    movObject:string|null = null
    selectedTile:Position|null = null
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
        let z = movObj.groundType ==="ground"?groundLevel:
        movObj.groundType ==="water"?waterLevel:0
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
        //this.selectedTile.x= 39
        //this.selectedTile.y= 39
        drawSprite1x1_real(this.selectedTile,"NW",tiles.star,tiles.star);
    }
    setSelectedTile(newData:Position|null){
        this.selectedTile = newData
    }
}
export const userSelection = UserSelection.instance