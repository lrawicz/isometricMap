import "./waterControler.css";
import { getWaterLevel, setWaterLevel, minWaterLevel, maxWaterLevel } from "../../data/Zlevel";

export function setupWaterControls() {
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
}