import { groundLevel, getWaterLevel } from "../../../data/Zlevel"
import { setLogData } from "../../menu/menu"
import { visualizerObjectInfo } from "../../tools/ojectVisualizer"
import { DynamicObject, isoPosition } from "../interfaces"
import { ObjAdministrator } from "./objectAdministrator"

class UserSelection {
    private static _instance: UserSelection | null = null
    //movObject:string|null = null
    movObject: DynamicObject | null = null
    selectedTile: isoPosition | null = null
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
        if (!this.movObject) return null
        if (!this.selection) return null
        let movObj = ObjAdministrator.getAllMovingObjects()[this.movObject.id]
        if (!movObj) return null // Evita que la app se caiga cuando el objeto que está siguiendo desaparece (undefined)
        const x: number = movObj.position.x || 0
        const y: number = movObj.position.y || 0
        let z = movObj.floorType !== "water" ? groundLevel : getWaterLevel()
        z++
        //console.log({x,y,z})
        this.selection.position = {...movObj.position,z:z}
        ObjAdministrator.totalObj[this.selection!.id] = this.selection!
        setLogData(this.selection.position)
        this.setSelectedTile(this.selection.position)
        visualizerObjectInfo.visualize({...this.movObject.info})
    }
    drawSelectionPart1() {

    }
    drawSelectionPart2() {
        if (this.selectedTile === undefined) return null
        if (!this.selectedTile) return null
    }
    setSelectedTile(newData: isoPosition | null) {
        this.selectedTile = newData
    }
}
export const userSelection = UserSelection.instance
