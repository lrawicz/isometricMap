import { map2D } from "../../../../../core/isometric/singletons/mapAdministrator";
import { subMapMainColumn } from "./submapMainColumn";


export const subMapPostaMediana:{start:{x:number,y:number},map:map2D } ={
    start:{x:subMapMainColumn.start.x +30,y:subMapMainColumn.start.y +117},
    map: [        
        //<01-10>
        [
            "floor-concrete","floor-concrete",null,"floor-concrete","floor-concrete","floor-concrete",null,"floor-concrete","floor-concrete",
        ],
        [
            "floor-concrete","floor-concrete",null,"floor-concrete","floor-concrete","floor-concrete",null,"floor-concrete","floor-concrete",
        ],
        [
            null,null,null,null,
            "floor-concrete",
            null,null,null,null,
        ],
        [
            null,null,null,null,
            "floor-concrete",
            null,null,null,null,
        ],
        [
            null,null,null,null,
            "floor-concrete",
            null,null,null,null,
        ],
        //</01-10>
       
        ]
}
