import { map2D } from "../../../../core/isometric/singletons/mapAdministrator";
import { subMapMainColumn } from "./port/submapMainColumn";

export const subMapParking:{start:{x:number,y:number},map:map2D } ={
    start:{x:subMapMainColumn.start.x-14,y:subMapMainColumn.start.y+2},
    map:[
        ["floor-parkingNW","floor-concreteLight","floor-parkingSE"],
        ["floor-parkingNW","floor-concreteLight","floor-parkingSE"],
        ["floor-parkingNW","floor-concreteLight","floor-parkingSE"],
        ["floor-parkingNW","floor-concreteLight","floor-parkingSE"],
        ["floor-parkingNW","floor-concreteLight","floor-parkingSE"],
        ["floor-parkingNW","floor-concreteLight","floor-parkingSE"],
        ["floor-parkingNW","floor-concreteLight","floor-parkingSE"],
        ["floor-parkingNW","floor-concreteLight","floor-parkingSE"],
        ["floor-parkingNW","floor-concreteLight","floor-parkingSE"],
        ["floor-parkingNW","floor-concreteLight","floor-parkingSE"],
        ["floor-concreteLight","floor-concreteLight","floor-concreteLight"],
    ]
}
