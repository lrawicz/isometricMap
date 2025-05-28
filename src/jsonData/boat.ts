import { SpriteJSONData } from "./interface";

let a = 46
a = 46
export const boatJSON:SpriteJSONData = {
    spriteSheetSrc:"images/objects/spritesheet/barco_total_testing.png",
    //img:undefined, definido a futuro
    sprites:{
        proa:{
            NW:[{
                startX:256,
                startY:0,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 40,  y: 58}  
            }],
            NE:[{
                anchorOffset: { x: 40,  y: 58}  
            }],
            //SW:[{}]
            SE:[{
                startX:0,
                startY:0,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 10,   y: 130 }
            }]
        },
        body:{
            SE:[{
                startX:256,
                startY:256,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 78,  y: 64 }  // Ejemplo: Popa en la parte sup-izq del sprite
            }],
            NW:[{
                startX:256,
                startY:256,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 40,   y: 44 }// Ejemplo: Popa en la parte inf-der del sprite
            }],
            NE:[{
                anchorOffset: { x: 40,   y: 44 }// Ejemplo: Popa en la parte inf-der del sprite
            }]
        },
        popa:{
            SE:[{
                startX:0,
                startY:128+a,
                width: 128,
                height: 128-a,
                frames:null,
                anchorOffset: { x: 0,  y: -128/2+12 }  // Ejemplo: Popa en la parte sup-izq del sprite
            }],
            NW:[{
                startX:256,
                startY:256*2,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 40,   y: 70 }// Ejemplo: Popa en la parte inf-der del sprite
            }],
            NE:[{
                anchorOffset: { x: 40,   y: 70 }// Ejemplo: Popa en la parte inf-der del sprite
            }]
        },

    }
}