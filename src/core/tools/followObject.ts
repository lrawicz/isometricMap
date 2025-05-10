import { groundLevel, waterLevel } from "../../data/Zlevel"
import { MovingObject, MovObjAdministrator } from "../isometric/MovingObjectAdministrator"
import { setSelectedTile } from "../isometric/selectedTile"
import { setLogData } from "../menu/menu"

class FollowObject{
    private static _instance:FollowObject|null = null
    movObject:string|null = null
    setObject(MovingObjectId:string|null){
        if(!MovingObjectId) {
            this.movObject = null
            return null
        }else{
            this.movObject = MovingObjectId    
        }
        0
    }
    
    public static get instance(): FollowObject {
        if (this._instance === null) {
          this._instance = new FollowObject();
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
        console.log({x,y,z})
        setLogData({x,y,z})
        setSelectedTile({x,y,z})
    }
}
export const followObject = FollowObject.instance