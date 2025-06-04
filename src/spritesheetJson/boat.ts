import { SpriteJSONData } from "./interface";

export const boatSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc:"images/objects/spritesheet/barco_total_testing.png",
    //img:undefined, definido a futuro
    sprites:{
        proa:{
            NW:[{
                startX:256,
                startY:0,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 0,  y: 0}  
            }],
            NE:[{
                anchorOffset: { x: 0,  y: 0}  
            }],
            SE:[{
                startX:0,
                startY:0,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 0,   y: 0 }
            }],
            SW:[{
                anchorOffset: { x: 0,   y: 0 }
            }]
        },
        body:{
            SE:[{
                startX:0,
                startY:256,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 0,  y: 0 } 
            }],
            NW:[{
                startX:256,
                startY:256,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 0,   y: 0 }
            }],
            NE:[{
                anchorOffset: { x: 0,   y: 0 }
            }],
            SW:[{
                anchorOffset: { x: 0,   y: 0 }
            }]
        },
        popa:{
            SE:[{
                startX:0,
                startY:256*2,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  
            }],
            NW:[{
                startX:256,
                startY:256*2,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 0,   y: 0 }
            }],
            NE:[{
                anchorOffset: { x: 0,   y: 0 }
            }],
            SW:[{
                anchorOffset: { x: 0,   y: 0 }
            }]
        },

    }
}