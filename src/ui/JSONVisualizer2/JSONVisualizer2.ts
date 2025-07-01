import "./JSONVisualizer2.css";
import '@shoelace-style/shoelace/dist/components/tab-group/tab-group.js'
import '@shoelace-style/shoelace/dist/components/tab/tab.js'
import '@shoelace-style/shoelace/dist/components/tab-panel/tab-panel.js'

import waterControlsHTML from './JSONVisualizer2.html?raw'

/**
 * Crea de forma recursiva una estructura DOM para visualizar un objeto, array o valor primitivo.
 * @param data El dato a visualizar.
 * @returns Un HTMLElement que representa el dato.
 */
function createDOMFromObject(data: any): HTMLElement {
    // Si el dato es nulo o indefinido, mostrarlo como texto simple.
    if (data === null || data === undefined) {
        const valueSpan = document.createElement('span');
        valueSpan.className = 'json-value json-null';
        valueSpan.textContent = String(data);
        return valueSpan;
    }

    // Para arrays
    if (Array.isArray(data)) {
        const list = document.createElement('ul');
        list.className = 'json-array';
        data.forEach(item => {
            const listItem = document.createElement('li');
            listItem.appendChild(createDOMFromObject(item));
            list.appendChild(listItem);
        });
        return list;
    }

    // Para objetos
    if (typeof data === 'object') {
        const list = document.createElement('ul');
        list.className = 'json-object';
        Object.entries(data).forEach(([key, value]) => {
            const listItem = document.createElement('li');
            const keySpan = document.createElement('span');
            keySpan.className = 'json-key';
            keySpan.textContent = `${key}: `;
            listItem.appendChild(keySpan);

            listItem.appendChild(createDOMFromObject(value));
            list.appendChild(listItem);
        });
        return list;
    }

    // Para valores primitivos (string, number, boolean)
    const valueSpan = document.createElement('span');
    valueSpan.className = `json-value json-${typeof data}`;
    // Si es un string, añadir comillas
    valueSpan.textContent = typeof data === 'string' ? `"${data}"` : String(data);
    return valueSpan;
}
export class JSONVisalizer2{
    private lastValue:Record<string,any> = {}
    private _divID:string
    constructor(divID:string,placement:string="top"){
        /*
        <divDOM class= "JSONVisualizer2">
            <slTab>
            </slTab>
        </>
        */
       this._divID = divID;
        const divDOM:HTMLElement|null = document.getElementById(this._divID);
        if(!divDOM) return ;
        const slTab = document.createElement('sl-tab-group');
        slTab.setAttribute("placement",placement)
        slTab.id = `${this._divID}-tab-group`
        divDOM.appendChild(slTab);
//
    }
    visualize(data:Record<string,any>){
        if(JSON.stringify(data) === JSON.stringify(this.lastValue)) return ;
        this.lastValue = data;

        const tabGroup:HTMLElement|null = document.getElementById(`${this._divID}-tab-group`);
        if(!tabGroup) return ;
        tabGroup.innerHTML = ""
        Object.entries(data).forEach(([key,value], index)=>{
            const slTab = document.createElement('sl-tab');
            slTab.setAttribute('panel',key);
            slTab.setAttribute('slot',"nav");
            slTab.textContent = key;

            // Si es la primera pestaña, la marcamos como activa.
            if (index === 0) {
                slTab.setAttribute('active', '');
            }
            
            const slTabPanel = document.createElement('sl-tab-panel');
            slTabPanel.setAttribute('name',key);
            slTabPanel.innerHTML = ''; // Limpiar contenido previo
            slTabPanel.appendChild(createDOMFromObject(value));
            
            tabGroup.appendChild(slTab)
            tabGroup.appendChild(slTabPanel)
        })
    }

}
export function JSONVisualizer2_loader(){
    const waterControlsContainer = document.getElementById('testing-controls-UI');
    if (waterControlsContainer) {
        waterControlsContainer.innerHTML = waterControlsHTML;
    }
}
export const objectInfo_visualizer:JSONVisalizer2 = new JSONVisalizer2("objectInfo-UI")
export const weatherInfo_visualizer:JSONVisalizer2 = new JSONVisalizer2("weatherInfo-UI")
export const cameraInfo_visualizer:JSONVisalizer2 = new JSONVisalizer2("cameraInfo-UI")
