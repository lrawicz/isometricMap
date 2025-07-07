import { WC_loader as waterController_Loader } from './waterControl/waterControler';
import  { metaMapa_loader } from './metaMapa/metaMapa';
import { searcher_loader } from './searcher/searcher';

export function setupUI() {
    // waterController_Loader()
    searcher_loader()
    metaMapa_loader()
}