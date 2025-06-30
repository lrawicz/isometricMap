import { WC_loader as waterController_Loader } from './waterControl/waterControler';
import  { metaMapa_loader } from './metaMapa/metaMapa';

export function setupUI() {
    waterController_Loader()
    metaMapa_loader()
}