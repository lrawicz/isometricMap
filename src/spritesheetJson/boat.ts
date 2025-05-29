import { SpriteJSONData } from "./interface";

let a = 46
a = 46
export const boatJSON:SpriteJSONData = {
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
                anchorOffset: { x: 40,  y: 58}  
            }],
            NE:[{
                anchorOffset: { x: 40,  y: 58}  
            }],
            SE:[{
                startX:0,
                startY:0,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 30,   y: 117 }
            }],
            SW:[{
                anchorOffset: { x: -45,   y: 120 }
            }]
        },
        body:{
            SE:[{
                startX:0,
                startY:256,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 53,  y: 60 } 
            }],
            NW:[{
                startX:256,
                startY:256,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 40,   y: 44 }
            }],
            NE:[{
                anchorOffset: { x: 40,   y: 44 }
            }],
            SW:[{
                anchorOffset: { x: -54,   y: 45 }
            }]
        },
        popa:{
            SE:[{
                startX:0,
                startY:256*2,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 40,  y: 70 }  
            }],
            NW:[{
                startX:256,
                startY:256*2,
                width: 256,
                height: 256,
                frames:null,
                anchorOffset: { x: 40,   y: 70 }
            }],
            NE:[{
                anchorOffset: { x: 40,   y: 70 }
            }],
            SW:[{
                anchorOffset: { x: -40,   y: 70 }
            }]
        },

    }
}