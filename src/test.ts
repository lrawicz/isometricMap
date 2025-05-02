import { isoToScreen, screenToIso, screenToIso_v4 } from "./tools/math";

const p = { x: 7, y: 3, z: 1 };
const [sx, sy] = isoToScreen(p);
console.log(screenToIso_v4(sx, sy, p.z)); // ¿vuelve 7,3,1?