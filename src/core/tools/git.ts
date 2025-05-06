import { scale } from "../isometric/camera"
import { TILE_HEIGHT, TILE_WIDTH } from "../isometric/types"

const ntiles = 39
export const getPosition = (mouseX:number,mouseY:number) => {
	const _y = ((mouseY) - TILE_HEIGHT*scale * 2) / (TILE_HEIGHT*scale)
	const _x = (mouseX )/ (TILE_WIDTH*scale) 
	let x = Math.floor(_y - _x)
	let y = Math.floor(_x + _y)
	return { x, y }
}