import { map2D } from "../../../../../core/isometric/singletons/mapAdministrator";
import { subMapMainColumn } from "./submapMainColumn";


export const submapPortFinal:{start:{x:number,y:number},map:map2D } ={
    start:{x:subMapMainColumn.start.x +51,y:subMapMainColumn.start.y +109},
    map: [        
        //<01-10>
        ["floor-concrete","floor-concrete",],
        ["floor-concrete","floor-concrete",],
        ["floor-concrete","floor-concrete",],
        ["floor-concrete","floor-concrete",],
        ["floor-concrete","floor-concrete",],
        ["floor-concrete","floor-concrete",],
        ["floor-concrete","floor-concrete",],
        ["floor-concrete","floor-concrete",],
        ["floor-concrete","floor-concrete",],
        ["floor-concrete","floor-concrete",],
        //</01-1
        //</11-1
        ["floor-concrete","floor-concrete",],
        ["floor-concrete","floor-concrete",],
        ["floor-concrete","floor-concrete",],
        //</11-13>

        ]
}
