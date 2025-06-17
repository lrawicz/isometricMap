import { groundLevel, getWaterLevel } from "../../../data/Zlevel"
import { setLogData } from "../../menu/menu"
import { visualizerObjectInfo } from "../../tools/ojectVisualizer"
import { DynamicObject, isoPosition } from "../interfaces"
import { ObjAdministrator } from "./objectAdministrator"

class UserSelection {
    private static _instance: UserSelection | null = null
    //movObject:string|null = null
    movObject: DynamicObject | null = null
    selection: DynamicObject | null = null
    setObject(MovingObject: DynamicObject | null) {
        if (!MovingObject) {
            this.movObject = null
            return null
        } else {
            this.movObject = MovingObject

            this.selection = {
                floorType: this.movObject.floorType,
                id: 'selection',
                orientation: this.movObject.orientation,
                position: this.movObject.position,
                positionFromServer: this.movObject.position,
                size: this.movObject.size,
                type: 'selection',
                nonInteractive:true,
            }

            ObjAdministrator.totalObj[this.selection.id] = this.selection
        }
    }

    public static get instance(): UserSelection {
        if (this._instance === null) {
            this._instance = new UserSelection();
        }
        return this._instance;
    }

    follow() {
        if (!this.selection) return null
        if (this.movObject){
            let movObj = ObjAdministrator.getAllMovingObjects()[this.movObject.id]
            if (!movObj) return null // Evita que la app se caiga cuando el objeto que está siguiendo desaparece (undefined)
            let z = movObj.floorType !== "water" ? groundLevel : getWaterLevel()
            z++
            this.selection.position = {...movObj.position,z:z}
        }
        setLogData(this.selection.position)
        ObjAdministrator.totalObj[this.selection!.id] = this.selection!
        visualizerObjectInfo.visualize({...this.movObject?.info})

    }

    setSelectedTile(newData: isoPosition | null,floorType:"ground"|"water"="ground") {
        this.movObject =null
        if (!newData) return null
        
        this.selection = {
            floorType,
            id: 'selection',
            orientation: "SE",
            position: newData,
            positionFromServer: newData,
            size: { length: 1, width: 1 },
            type: 'selection',
            nonInteractive:true,
        }
        ObjAdministrator.totalObj[this.selection.id] = this.selection
        setLogData(this.selection.position)

    }
}
export const userSelection = UserSelection.instance
