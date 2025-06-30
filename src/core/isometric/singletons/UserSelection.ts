import { groundLevel, getWaterLevel } from "../../../data/Zlevel"
import { JSONVisualizer_SelectedInfo } from "../../../ui/JSONVisualizer/JSONVisualizer"
import { DynamicObject, isoPosition } from "../interfaces"
import { mapAdministrator } from "./mapAdministrator"
import { ObjAdministrator } from "./objectAdministrator"

class UserSelection {
    private static _instance: UserSelection | null = null
    //movObject:string|null = null
    movObject: DynamicObject | null = null
    selection: DynamicObject | null = null
    selectionType:"tile"|"object"|null = null
    tile:isoPosition|null = null

    setObject(MovingObject: DynamicObject | null) {
        if (!MovingObject) {
            this.movObject = null
            return null
        } else {
            this.selectionType = "object"
            this.movObject = MovingObject
            this.selection = {
                floorType: this.movObject.floorType,
                id: 'selection',
                orientation: this.movObject.orientation,
                position: this.movObject.position,
                positionFromServer: this.movObject.positionFromServer,
                size: this.movObject.size,
                type: 'selection',
                nonInteractive:true,
            }

        }
    }

    public static get instance(): UserSelection {
        if (this._instance === null) {
            this._instance = new UserSelection();
        }
        return this._instance;
    }

    follow() {
        if (this.selectionType === null){
            delete ObjAdministrator.totalObj['selection']
            this.selection = null
            JSONVisualizer_SelectedInfo.visualize({},"Seleccione un objeto")
            return null
        }
        if(this.selectionType === "tile" && this.tile){
            if(!this.selection) return null
            this.selection.position = {...this.tile}
            ObjAdministrator.totalObj[this.selection.id] = this.selection

            JSONVisualizer_SelectedInfo.visualize({
                ...this.tile,
                cubo:mapAdministrator.getActiveMap()[this.tile.z-1][this.tile.y-0.5][this.tile?.x-0.5]
            },
            "Tile seleccionada")
            if(!this.selection) return null

        }
        if(this.selectionType === "object" && this.movObject){
            if(!this.selection) return null
            let movObj = ObjAdministrator.getAllMovingObjects()[this.movObject.id]
            if(!movObj) {
                this.selectionType =null
                this.movObject = null
                return null
            }
            if (!movObj) return null // Evita que la app se caiga cuando el objeto que está siguiendo desaparece (undefined)
            let z = movObj.floorType !== "water" ? groundLevel : getWaterLevel()
            z++
            this.selection.position = {...movObj.position,z:z}
            this.selection.orientation = movObj.orientation
            this.selection.positionFromServer = movObj.positionFromServer
            this.selection.size = movObj.size
            // requiero acceder a totalObj para que se actualice la informacion. Si voy directo con movObject solo tengo info "vieja"
            JSONVisualizer_SelectedInfo.visualize({...ObjAdministrator.totalObj[this.movObject.id].info},"Objeto seleccionado")
        }
        
        
        ObjAdministrator.totalObj[this.selection!.id] = this.selection!
    }

    setSelectedTile(newData: isoPosition | null,floorType:"ground"|"water"="ground") {
        this.movObject =null
        
        if (!newData) return null
        this.selectionType = "tile"
        this.tile = newData
        const position = {x:this.tile.x,y:this.tile.y,z:this.tile.z}
        this.selection = {
            floorType,
            id: 'selection',
            orientation: "SE",
            position: position,
            positionFromServer: position,
            size: { length: 1, width: 1 },
            type: 'selection',
            nonInteractive:true,
        }

    }
}
export const userSelection = UserSelection.instance
