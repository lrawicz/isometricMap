import { SpriteJSONData } from "../core/isometric/interfaces";

export const boatSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc:"./objects/spritesheet/barco_total_testing.png",
    //img:undefined, definido a futuro
    sprites:{
        proa:{
            NW:[{
                startX:256*1,
                startY:256*0,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 0,  y: 0}  
            }],
            NE:[{
                anchorOffset: { x: 0,  y: 0}  
            }],
            SE:[{
                startX:256*0,
                startY:256*0,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 0,   y: 0 }
            }],
            SW:[{
                anchorOffset: { x: 0,   y: 0 }
            }]
        },
        bodyEmpty:{
            SE:[{
                startX:256*0,
                startY:256*1,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 0,  y: 0 } 
            }],
            NW:[{
                startX:256*1,
                startY:256*1,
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
        bodyFull:{
            SE:[{
                startX:256*0,
                startY:256*3,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 0,  y: 0 } 
            }],
            NW:[{
                startX:256*1,
                startY:256*3,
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
                startX:256*0,
                startY:256*2,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 0,  y: 0 }  
            }],
            NW:[{
                startX:256*1,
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