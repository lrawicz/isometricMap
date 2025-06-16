import { SpriteJSONData } from "../core/isometric/interfaces";

export const truckSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc:"./objects/spritesheet/truck.png",
    sprites:{
        head:{
            SE:[{
                startX:128*0,
                startY:128*1,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
            NW:[{
                startX:128*0,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        bodyEmpty:{
            SE:[{
                startX:128*1,
                startY:128*1,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
            NW:[{
                startX:128*1,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        bodyContainer:{
            SE:[{
                startX:128*2,
                startY:128*1,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
            NW:[{
                startX:128*2,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        bodyWood:{
            SE:[{
                startX:128*3,
                startY:128*1,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
            NW:[{
                startX:128*3,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        }


}
}