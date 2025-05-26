import { SpriteJSONData } from "./interface";

export const boatJSON:SpriteJSONData = {
    spriteSheetSrc:"images/objects/spritesheet/coche128-fix.png",
    //img:undefined, definido a futuro
    sprites:{
        base:{
            SE:[{
                startX:0,
                startY:128,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite
            }],
            NW:[{
                startX:0,
                startY:0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,   y: 0 }// Ejemplo: Popa en la parte inf-der del sprite
            }]
    }
    }
}