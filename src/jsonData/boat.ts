import { SpriteJSONData } from "./interface";

export const boatJSON:SpriteJSONData = {
    spriteSheetSrc:"images/objects/spritesheet/coche128-02.png",
    spriteSize:128,
    img:null,
    originalSize:{length:2,width:1},
    oneSquare:{
        SE:[{
            startX:0,
            startY:0,
            width: 128,
            height: 82,
            frames:null,
            anchorOffset: { x: 12,  y: 70 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
        }],
        NW:[{
            startX:0,
            startY:82,
            width: 128,
            height: 82,
            frames:null,
            anchorOffset: { x: 12,   y: 92 }// Ejemplo: Popa en la parte inf-der del sprite
        }]
    }
}