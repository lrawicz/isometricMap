import { SpriteJSONData } from "../core/isometric/interfaces";

export const montacargasSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc:"./objects/spritesheet/Montacargas.png",
    sprites:{
        baseFront:{
            SE:[{
                startX:512*0,
                startY:512*0,
                width: 512,
                height: 512,
                frames:null,
                anchorOffset: { x: 160,  y: 500 }
                ///anchorOffset:{ x: 200*10.9,  y: 100*17.05 }  -- length 5
            }],
        },
        baseFrontWithContainer:{
            SE:[{
                startX:512*1,
                startY:512*0,
                width: 512,
                height: 512,
                frames:null,
                anchorOffset: { x: 160,  y: 500 }
                ///anchorOffset:{ x: 200*10.9,  y: 100*17.05 }  -- length 5
            }],
        },
        baseBack:{
            SE:[{
                startX:512*0,
                startY:512*1,
                width: 512,
                height: 512,
                frames:null,
                anchorOffset: { x: 272,  y: 240}
                //anchorOffset: { x: 240*2.5,  y: 100*4.5 }
                ///anchorOffset:{ x: 200*10.9,  y: 100*17.05 }  -- length 5
            }],
        }
}
}
//