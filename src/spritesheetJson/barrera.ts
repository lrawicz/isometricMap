import { SpriteJSONData } from "../core/isometric/interfaces";

export const barreraSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc:"./objects/spritesheet/barrera.png",
    //img:undefined, definido a futuro
    sprites:{
        base_00:{
            SE:[{
                startX:128*0,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,   y: 0 }
            }]
        },
        barrrera_01:{
            SE:[{
                startX:128*1,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 } 
            }]
           
        },
    }
}