import { SpriteJSONData } from "../core/isometric/interfaces";

export const carSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc:"./objects/spritesheet/coche128-fix2.png",
    //img:undefined, definido a futuro
    sprites:{
        base:{
            SE:[{
                startX:0,
                startY:0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: -128/2+15,  y: -128/2-15 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
            SW:[{
                anchorOffset:{x:-(-128/2+15),y:+(-128/2-15)}
            }],
            NE:[{
                anchorOffset:{x:+128/2-15,y:-128/2-15}
            }],
            NW:[{
                startX:0,
                startY:0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: -128/2+15,   y: -128/2-15 }// Ejemplo: Popa en la parte inf-der del sprite
            }]

        }
    }
}