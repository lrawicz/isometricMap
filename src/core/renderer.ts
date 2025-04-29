import { getScaledSizeInPixels, isoToScreen } from "../tools/math";
import { tiles, tileSize } from "./tileset";
//import { map01, waterLevel } from "./world";
import { camera, scale } from "./camera";
import { canvas, ctx } from "./canvas";
import { map01 } from "./data/maps/map01";
import { waterLevel } from "./data/water";


export function drawAll(maxLevel:number=5) {
const scaledTileWidth = tileSize.width * scale;
const scaledTileHeight = tileSize.height *2 * scale;
//draw water and port
for (let actualLevel = 1; actualLevel <= maxLevel; actualLevel++) {
    for (let y = 0; y < map01.length; y++) {
    for (let x = 0; x < map01[y].length; x++) {
        const tipo = map01[y][x]===null?"water":map01[y][x];
        const [sx, sy] = isoToScreen({x, y},tileSize,camera,scale,canvas);
        const tile = tiles[tipo as keyof typeof tiles];
        
        if("boat"===tipo  && actualLevel == waterLevel+1) {
            
            const scaledSize = getScaledSizeInPixels({width:3,height:2},"north")

            ctx.drawImage(
            tile,
            sx - scaledTileWidth / 2,
            sy - scaledTileHeight - ((tileSize.height / 2)  * actualLevel) *scale ,
            scaledSize.width * scale,
            scaledSize.height * scale,
            //scaledTileWidth, // * scaledSize.width,
            //scaledTileHeight,// * scaledSize.height
        );
        }
        if(["boat","water",null].includes(tipo)  && waterLevel<actualLevel) continue

        ctx.drawImage(
            ["boat","water",null].includes(tipo)?tiles.water:tile,
            sx - scaledTileWidth / 2,
            sy - scaledTileHeight - ((tileSize.height / 2)  * actualLevel) *scale ,
            scaledTileWidth ,
            scaledTileHeight 
        );
    }}
}
}
