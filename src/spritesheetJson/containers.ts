import { SpriteJSONData } from "./interface";

export const containerSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc:"images/objects/spritesheet/containersSpriteSheet.png",
    //img:undefined, definido a futuro
    sprites:{
        long3:{
            NW:[{
                startX:128*0,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        long1:{
            NW:[{
                startX:128*1,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        short3:{
            NW:[{
                startX:128*0,
                startY:128*1,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        },
        short1:{
            NW:[{
                startX:128*1,
                startY:128*1,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  // Ejemplo: Popa en la parte sup-izq del sprite (si SE es vista opuesta)
            }],
        }


    }
}