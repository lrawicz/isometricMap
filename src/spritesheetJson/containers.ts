import { SpriteJSONData } from "../core/isometric/interfaces";

export const containerSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc:"./objects/spritesheet/containersSpriteSheet.png",
    //img:undefined, definido a futuro
    sprites:{
        long3:{
            SE:[{
                startX:128*0,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        long2:{
            SE:[{
                startX:128*1,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        long1:{
            SE:[{
                startX:128*2,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        short3:{
            SE:[{
                startX:128*0,
                startY:128*1,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        short2:{
            SE:[{
                startX:128*1,
                startY:128*1,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        short1:{
            SE:[{
                startX:128*2,
                startY:128*1,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        }


    }
}