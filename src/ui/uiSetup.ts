import { WC_loader as waterController_Loader } from './waterControl/waterControler';
import  { metaMapa_loader } from './metaMapa/metaMapa';
import { JSONVisualizer2_loader } from './JSONVisualizer2/JSONVisualizer2';

export function setupUI() {
    waterController_Loader()
    metaMapa_loader()
    JSONVisualizer2_loader()
}