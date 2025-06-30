import "./waterControler.css";
import waterControlsHTML from './waterControler.html?raw'

import { getWaterLevel, setWaterLevel, minWaterLevel, maxWaterLevel } from "../../data/Zlevel";

function setupWaterControls() {
    const showControls = false;

    const raiseButton = document.getElementById('raise-water') as HTMLButtonElement;
    const lowerButton = document.getElementById('lower-water') as HTMLButtonElement;
    const levelDisplay = document.getElementById('water-level-display');

    const updateControls = () => {
        const currentLevel = getWaterLevel();
        if (levelDisplay) {
            levelDisplay.textContent = `Nivel: ${currentLevel}`;
        }

        raiseButton.disabled = currentLevel >= maxWaterLevel;
        lowerButton.disabled = currentLevel <= minWaterLevel;
    };

    raiseButton.addEventListener('click', () => {
        setWaterLevel(getWaterLevel() + 1);
        updateControls();
    });

    lowerButton.addEventListener('click', () => {
        setWaterLevel(getWaterLevel() - 1);
        updateControls();
    });

    updateControls();

    if(showControls) document.getElementById('water-controls')!.style.display = 'block'; 
}

export function WC_loader(){
    const waterControlsContainer = document.getElementById('water-controls-UI');
    if (waterControlsContainer) {
        waterControlsContainer.innerHTML = waterControlsHTML;
        setupWaterControls()
    }
}