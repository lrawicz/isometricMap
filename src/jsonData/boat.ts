import { SpriteJSONData } from "./interface";

export const boatJSON:SpriteJSONData = {
    spriteSheetSrc:"images/objects/spritesheet/coche128-fix2.png",
    //img:undefined, definido a futuro
    sprites:{
        base:{
            SE:[{
                startX:0,
                startY:128+40,
                width: 128,
                height: 128-46,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite
            }],
            NW:[{
                startX:0,
                startY:46,
                width: 128,
                height: 128-46,
                frames:null,
                anchorOffset: { x: 0,   y: 0 }// Ejemplo: Popa en la parte inf-der del sprite
            }]
    }
    }
}