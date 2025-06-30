import { boats01Map } from "./boats01/boats01Map"
import { boats02Map } from "./boats02/boats02Map"
import { carbonMap } from "./carbon/carbonMap"
import { casitaMap } from "./casita/casitaMap"
import { containersMap } from "./containers/containersMap"
import { getGeneralMap } from "./general/generalMap"
import { parkingMap } from "./parking/parkingMap"
import { woodMap } from "./wood/woodMap"



export const all2DMaps = {
    boats01:boats01Map,
    boats02:boats02Map,
    carbon:carbonMap,
    casita:casitaMap,
    containers:containersMap,
    parking:parkingMap,
    wood:woodMap,
    general:getGeneralMap()
}