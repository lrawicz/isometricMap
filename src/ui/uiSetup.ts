import { setupWaterControls } from './waterControl/waterControler';
import waterControlsHTML from './waterControl/waterControler.html?raw'
import metaMapaHTML from './metaMapa/metaMapa.html?raw'

export function setupUI() {
    const waterControlsContainer = document.getElementById('water-controls-UI');
    if (waterControlsContainer) {
        waterControlsContainer.innerHTML = waterControlsHTML;
        setupWaterControls()
    }

    // const metaMapaContainer = document.getElementById('metaMapa-UI');
    // if (metaMapaContainer) {
    //     metaMapaContainer.innerHTML = metaMapaHTML;
    //     setupWaterControls()
    // }
}