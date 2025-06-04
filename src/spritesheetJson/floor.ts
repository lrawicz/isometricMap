import { SpriteJSONData } from "./interface";

export const floorSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc:"images/tiles/floor.png",
    sprites:{
        lineaSurEste:{
            NW:[{
                startX:0,
                startY:0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        lineaNorOeste:{
            NW:[{
                startX:0,
                startY:128,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        doblePunteado:{
            NW:[{
                startX:0,
                startY:128*2,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        concrete:{
            NW:[{
                startX:0,
                startY:128*3,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        water:{
            NW:[{
                startX:0,
                startY:128*4,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        ground:{
            NW:[{
                startX:0,
                startY:128*7,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        concreteLight:{
            NW:[{
                startX:0,
                startY:128*8,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        grass:{
            NW:[{
                startX:0,
                startY:128*9,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
  
}
}