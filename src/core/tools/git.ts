import { scale } from "../isometric/camera"
import { tileHeight, tileWidth } from "../isometric/tileSize"

const ntiles = 39
export const getPosition = (mouseX:number,mouseY:number) => {
	const _y = ((mouseY) - tileHeight() * 2) / (tileHeight()*scale)
	const _x = (mouseX )/ (tileWidth()*scale) 
	let x = Math.floor(_y - _x)
	let y = Math.floor(_x + _y)
	return { x, y }
}