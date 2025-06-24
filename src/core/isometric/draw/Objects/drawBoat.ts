import { DynamicObject } from "../../interfaces";
import { universalDraw_new, universalDrawOptions } from "./universalDraw_new";

export function drawBoat(entity: DynamicObject) {
    const options:universalDrawOptions={
        position:{x:0,y:0,z:entity.position.z},
        sprite:"base",
        flip:false,
        reEscale:false,
    }

    const difPosition:Record<string,{x:number,y:number}>={
        NW:{x:-1,y:0},
        NE:{x:0,y:-1},
        SE:{x:+1,y:0},
        SW:{x:0,y:+1},
    }
    const minZ:number= 0
    const maxZ:number= 0


    const exWidth = ["NW","SE"].includes(entity.orientation)?entity.size.width:entity.size.length
    const exLength = ["NW","SE"].includes(entity.orientation)?entity.size.length:entity.size.width
    const minY:number= (0.5 -(exWidth/2))
    const minX:number= (0.5 -(exLength/2))
    const maxY:number= (0.5 +(exWidth/2))-1
    const maxX:number= (0.5 +(exLength/2))-1

    for (let z = minZ; z <=maxZ; z++) {
    for (let y = minY; y <=maxY; y++ ){
    for (let x = minX; x <=maxX; x++ ){
        options.position = {
            x:entity.position.x +x,
            y:entity.position.y +y,
            z:entity.position.z + z
        }
        options.sprite= entity.hasContainer? "body_6":"body_0"
        switch(entity.orientation){
            case "NW":
                if(x===minX){
                    options.sprite = "proa"
                }
                if(x===maxX){
                    options.sprite = "popa"
                }
            break;
            case "NE":
                if(y===minY){
                    options.sprite = "proa"
                }
                if(y===maxY){
                    options.sprite = "popa"
                }
            break;
            case "SW":
                if(y===minY){
                    options.sprite = "popa"
                }
                if(y===maxY){
                    options.sprite = "proa"
                }
            break;
            case "SE":
                if(x===minX){
                    options.sprite = "popa"
                }
                if(x===maxX){
                    options.sprite = "proa"
                }
            break;
        }
        universalDraw_new(entity,options)

    }}}
}