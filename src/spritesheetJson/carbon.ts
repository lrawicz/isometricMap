import { SpriteJSONData } from "../core/isometric/interfaces";

export const carbonSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc:"./objects/spritesheet/carbon.png",
    sprites:{
        cube:{
            SE:[{
                startX:128*0,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        rampa:{
            SE:[{
                startX:128*0,
                startY:128*1,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        esquina:{
            SE:[{
                startX:128*0,
                startY:128*2,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
  
}
}