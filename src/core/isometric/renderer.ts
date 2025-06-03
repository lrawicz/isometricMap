import { mapAdministrator } from "./singletons/mapAdministrator";
import { ObjAdministrator } from "./singletons/objectAdministrator";
import { userSelection } from "./singletons/UserSelection";


export function rerender() {
  mapAdministrator.drawActiveMap()
  userSelection.drawSelectionPart1()
  ObjAdministrator.drawObjects()  
  userSelection.drawSelectionPart2()
}