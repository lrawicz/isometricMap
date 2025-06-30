import "./testing.css";
import '@shoelace-style/shoelace/dist/components/tab-group/tab-group.js'
import '@shoelace-style/shoelace/dist/components/tab/tab.js'
import '@shoelace-style/shoelace/dist/components/tab-panel/tab-panel.js'

import waterControlsHTML from './testing.html?raw'
export function testing_loader(){
    const waterControlsContainer = document.getElementById('testing-controls-UI');
    if (waterControlsContainer) {
        waterControlsContainer.innerHTML = waterControlsHTML;
    }
}