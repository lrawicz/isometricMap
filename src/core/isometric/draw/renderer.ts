import { mapAdministrator } from "../singletons/mapAdministrator";
import { ObjAdministrator } from "../singletons/objectAdministrator";


export function rerender() {
  mapAdministrator.drawActiveMap()
  ObjAdministrator.drawObjects()  
}