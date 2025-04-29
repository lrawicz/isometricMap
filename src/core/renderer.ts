import { isoToScreen } from "../tools/isoToScreen";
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
for (let actualLevel = 0; actualLevel <= maxLevel; actualLevel++) {
    for (let y = 0; y < map01.length; y++) {
    for (let x = 0; x < map01[y].length; x++) {
        const tipo = map01[y][x]===null?"water":map01[y][x];
        const [sx, sy] = isoToScreen({x, y},tileSize,camera,scale,canvas);
        const tile = tiles[tipo as keyof typeof tiles];
        
        if(["boat","water",null].includes(tipo)  && waterLevel-1<actualLevel) continue
        ctx.drawImage(
            ["boat","water",null].includes(tipo)?tiles.water:tile,
            sx - scaledTileWidth / 2,
            //sy - (tileHeight / 2 + (tileHeight/2)*actualLevel),
            sy - scaledTileHeight - ((tileSize.height / 2)  * actualLevel) *scale ,
            scaledTileWidth ,
            scaledTileHeight 
        );
    }}


    // draw boats
    for (let y = 0; y < map01.length; y++) {
    for (let x = 0; x < map01[y].length; x++) {
        const tipo = map01[y][x]===null?"water":map01[y][x];
        // );
        const tile = tiles[tipo as keyof typeof tiles];
        const [sx, sy] = isoToScreen({x, y},tileSize,camera,scale,canvas);
        if(["boat","water",null].includes(tipo)  && waterLevel-1<actualLevel) continue
        if(tipo === "boat")
        ctx.drawImage(
            tile,
            sx - scaledTileWidth / 2,
            sy - scaledTileHeight - ((tileSize.height / 2)  * actualLevel) *scale ,
            scaledTileWidth ,
            scaledTileHeight 
        );
    }}
}
}
