import { groundLevel, getWaterLevel } from "../../../data/Zlevel"
import { objectInfo_visualizer } from "../../../ui/JSONVisualizer2/JSONVisualizer2"
import { isometricCtx } from "../../canvas"
import { getAreaOfObject_inScreen, TILE_DEPTH_HEIGHT } from "../../tools/isometricTools"
import { camera } from "./camera"
import { universalDraw,universalDrawOptions } from "../draw/Objects/universalDraw"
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
            return null
        }
        if(this.selectionType === "tile" && this.tile){
            if(!this.selection) return null
            this.selection.position = {...this.tile}
            
            objectInfo_visualizer.visualize({
                posicion:this.tile,
                sprite:mapAdministrator.getActiveMap()[this.tile.z-1][this.tile.y-0.5][this.tile?.x-0.5]
            })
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
            objectInfo_visualizer.visualize({...ObjAdministrator.totalObj[this.movObject.id].info})
        }
        
        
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

    drawSquere(){
        if(!this.selection) return null
        let area:[number, number][] = 
            getAreaOfObject_inScreen(this.selection)
            .map((item)=>([item[0] ,item[1] +TILE_DEPTH_HEIGHT/4 * camera.getActualValue().scale]))
        
            isometricCtx.beginPath();
            isometricCtx.lineWidth = 15 * camera.getActualValue().scale;
            isometricCtx.strokeStyle = 'hsla(2, 94.00%, 46.10%, 0.51)';
            isometricCtx.fillStyle = 'hsla(64, 75.50%, 46.50%, 0.5)'; 
            isometricCtx.moveTo(area[0][0], area[0][1]); 
        for (let index = 1; index < area.length; index++) {
            const [x,y] = area[index];
            isometricCtx.lineTo(x, y); 
        }
        isometricCtx.closePath();
        isometricCtx.fill();
        isometricCtx.stroke();
    }

    drawArrow(){
        if(!this.selection) return null
        const options: universalDrawOptions = {
                position: { x: 0, y: 0, z: this.selection.position.z},
                sprite: "base",
                flip: false,
            }
        options.sprite = "arrow"
        options.position.y = this.selection.position.y//+(entityArea.minY+entityArea.maxY)/2
        options.position.x = this.selection.position.x //+(entityArea.minX+entityArea.maxX)/2
        options.position.superZ = 1
        universalDraw(this.selection, options)
    }
}
export const userSelection = UserSelection.instance
