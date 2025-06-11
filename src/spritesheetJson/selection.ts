import { SpriteJSONData } from "../core/isometric/interfaces";

export const selectionSpriteSheetJSON:SpriteJSONData = {
    spriteSheetSrc: "./objects/spritesheet/selection.png",
    sprites: {
        lineaSE: {
            SE: [{ // Obligatorio
                startX: 128 * 0,
                startY: 128 * 2,
                width: 128,
                height: 128,
                frames: null,
                anchorOffset: { x: 0, y: 0 }
            }],
            NW: [{
                startX: 128 * 0,
                startY: 128 * 2,
                width: 128,
                height: 128,
                frames: null,
                anchorOffset: { x: 0, y: 0 }
            }]
        },
        lineaNE: {
            SE: [{ // Obligatorio
                startX: 128 * 0,
                startY: 128 * 3,
                width: 128,
                height: 128,
                frames: null,
                anchorOffset: { x: 0, y: 0 }
            }],
            NW: [{ // Obligatorio
                startX: 128 * 0,
                startY: 128 * 3,
                width: 128,
                height: 128,
                frames: null,
                anchorOffset: { x: 0, y: 0 }
            }],
        },
        lineaNW: {
            SE: [{ // Obligatorio
                startX: 128 * 0,
                startY: 128 * 4,
                width: 128,
                height: 128,
                frames: null,
                anchorOffset: { x: 0, y: 0 }
            }],
            NW: [{ // Obligatorio
                startX: 128 * 0,
                startY: 128 * 4,
                width: 128,
                height: 128,
                frames: null,
                anchorOffset: { x: 0, y: 0 }
            }],
        },
        lineaSW: {
            SE: [{ // Obligatorio
                startX: 128 * 0,
                startY: 128 * 1,
                width: 128,
                height: 128,
                frames: null,
                anchorOffset: { x: 0, y: 0 }
            }],
            NW: [{ // Obligatorio
                startX: 128 * 0,
                startY: 128 * 1,
                width: 128,
                height: 128,
                frames: null,
                anchorOffset: { x: 0, y: 0 }
            }],
        },
        INDS: {
            SE:[{
                startX: 128 * 0,
                startY: 128 * 0,
                width: 128,
                height: 128,
                frames: null,
                anchorOffset: { x: 0, y: 0 }
            }],
            NW:[{
                startX: 128 * 0,
                startY: 128 * 0,
                width: 128,
                height: 128,
                frames: null,
                anchorOffset: { x: 0, y: 0 }
            }],
        },
        INDI: {
            SE:[{
                startX: 128 * 0,
                startY: 128 * 0,
                width: 128,
                height: 128,
                frames: null,
                anchorOffset: { x: 0, y: 0 }
            }],
            NW:[{
                startX: 128 * 0,
                startY: 128 * 5,
                width: 128,
                height: 128,
                frames: null,
                anchorOffset: { x: 0, y: 0 }
            }],
        }
    }
}