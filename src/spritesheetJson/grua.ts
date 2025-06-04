import { SpriteJSONData } from "./interface";

export const gruaSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc:"images/objects/spritesheet/montacargas.png",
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
                width: 128,
                height: 140,
                frames:null,
                anchorOffset: { x: 12,  y: 70 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        }
}
}
//