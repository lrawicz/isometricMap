import { groundLevel, getWaterLevel } from "../../../data/Zlevel"
import { setLogData } from "../../menu/menu"
import { tiles } from "../tileset"
import { drawSelection_part2 } from "../drawObjects/Done/drawSelection"
import { DynamicObject, isoPosition } from "../types"
import { ObjAdministrator } from "./objectAdministrator"
import { drawArrow } from "../drawObjects/Done/drawArrow"

class UserSelection {
    private static _instance: UserSelection | null = null
    //movObject:string|null = null
    movObject: DynamicObject | null = null
    selectedTile: isoPosition | null = null
    arrow: DynamicObject | null = null
    setObject(MovingObject: DynamicObject | null) {
        if (!MovingObject) {
            this.movObject = null
            return null
        } else {
            this.movObject = MovingObject

            this.arrow = {
                floorType: this.movObject.floorType,
                id: 'selection',
                orientation: this.movObject.orientation,
                position: this.movObject.position,
                size: this.movObject.size,
                type: 'selection',
            }

            ObjAdministrator.totalObj[this.arrow.id] = this.arrow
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
        let movObj = ObjAdministrator.getAllMovingObjects()[this.movObject.id]
        if (!movObj) return null // Evita que la app se caiga cuando el objeto que está siguiendo desaparece (undefined)
        const x: number = movObj.position.x || 0
        const y: number = movObj.position.y || 0
        let z = movObj.floorType !== "water" ? groundLevel : getWaterLevel()
        z++
        //console.log({x,y,z})
        this.arrow!.position = {x: x, y: y, z: z}
        ObjAdministrator.totalObj[this.arrow!.id] = this.arrow!
        setLogData({ x, y, z })
        this.setSelectedTile({ x, y, z })
    }
    drawSelectionPart1() {

    }
    drawSelectionPart2() {
        if (this.selectedTile === undefined) return null
        if (!this.selectedTile) return null
        drawSelection_part2(this.selectedTile, tiles.star)
    }
    setSelectedTile(newData: isoPosition | null) {
        this.selectedTile = newData
    }
}
export const userSelection = UserSelection.instance
