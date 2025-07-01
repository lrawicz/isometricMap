import { SpriteJSONData } from "../core/isometric/interfaces";


export const gruaSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc:"./objects/spritesheet/grua512.png",
    sprites:{
        base:{
            SE:[{
                startX:0,
                startY:0,
                originalSize:{
                    width:6,
                    height:3,
                    length: 5
                },
                width: 512,
                height: 512,
                frames:null,
                anchorOffset: { 
                    x: 40+20,
                    y: 100*50
                }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        }
}
}
//