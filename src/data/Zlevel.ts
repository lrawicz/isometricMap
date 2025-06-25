//min 0 max N

// export const waterLevel:number = 2
export const groundLevel: number = 4 //start at 0
export const maxZLevel: number = Math.max(5,groundLevel+1) //start at 0

let _waterLevel: number = 3;
const callbacks: (() => void)[] = [];

export const minWaterLevel: number = 0;
export const maxWaterLevel: number = maxZLevel;

export function registerWaterLevelCallback(callback: () => void): void {
    callbacks.push(callback);
}

export function getWaterLevel(): number {
    return _waterLevel;
}

export function setWaterLevel(level: number): void {
    const newLevel = Math.max(minWaterLevel, Math.min(level, maxWaterLevel));
    if (newLevel !== _waterLevel) {
        _waterLevel = newLevel;
        callbacks.forEach(cb => {
            cb();
        });
    } else {
        console.log("Nivel de agua no cambia (mismo valor)");
    }
}