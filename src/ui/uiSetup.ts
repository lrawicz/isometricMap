import { WC_loader as waterController_Loader } from './waterControl/waterControler';
import  { metaMapa_loader } from './metaMapa/metaMapa';
import { testing_loader } from './testing/testing';

export function setupUI() {
    waterController_Loader()
    metaMapa_loader()
    testing_loader()
}