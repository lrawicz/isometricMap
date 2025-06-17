import { SpriteJSONData } from "../core/isometric/interfaces";

export const carSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc:"./objects/spritesheet/car.png",
    sprites:{
        middle:{
            SE:[{
                startX:128*0,
                startY:128*1,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  
            }],
            SW:[{
                anchorOffset:{x:0,y:0}
            }],
            NE:[{
                anchorOffset:{x:0,y:0}
            }],
            NW:[{
                startX:128*0,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,   y: 0 }
            }]

        },
        duo:{
            SE:[{
                startX:128*1,
                startY:128*1,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  
            }],
            SW:[{
                anchorOffset:{x:0,y:0}
            }],
            NE:[{
                anchorOffset:{x:0,y:0}
            }],
            NW:[{
                startX:128*1,
                startY:128*0,
                width: 128,
                height: 128,
                frames:null,
                anchorOffset: { x: 0,   y: 0 }
            }]

        }
    }
}