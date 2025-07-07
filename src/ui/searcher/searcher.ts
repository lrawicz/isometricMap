import objectSearcherHTML from './searcher.html?raw'
import "./searcher.css";
import { ObjAdministrator } from '../../core/isometric/singletons/objectAdministrator';
import { DynamicObject } from '../../core/isometric/interfaces';
import { userSelection } from '../../core/isometric/singletons/UserSelection';
import { camera } from '../../core/isometric/singletons/camera';
import { isometricToScreen } from '../../core/tools/isometricTools';

export function searcher_loader(){
    const objSearcherContainer = document.getElementById('searcher-controls-UI');
    if (objSearcherContainer) {
        objSearcherContainer.innerHTML = objectSearcherHTML;
        const searcher = document.getElementById('searcher');
        const resultsContainer = document.getElementById('search-results');
        
        if(!searcher || !resultsContainer) return;
        resultsContainer.style.display = 'none'; // Ocultar al seleccionar

        searcher.addEventListener('sl-input', (event) => {
            const inputElement = event.target as HTMLInputElement;
            const searchTerm = inputElement.value.toLowerCase();

            // Limpiar resultados y ocultar el contenedor
            resultsContainer.innerHTML = '';
            resultsContainer.style.display = 'none';

            if(searchTerm.length < 3) return;

            const result = Object.values(ObjAdministrator.getAllMovingObjects())
                .filter((item:DynamicObject)=>{
                    // Asegurarse de que el objeto tiene un identificador para buscar
                    if(!item.info?.identificador) return false;

                    return Object.values(item.info.identificador)
                        .some((value:any) => 
                            String(value).toLowerCase().includes(searchTerm)
                        );
                });

            if (result.length > 0) {
                resultsContainer.style.display = 'block'; // Mostrar contenedor
                result.forEach((item:DynamicObject) => {
                    const option = document.createElement('sl-menu-item');
                    const icon = document.createElement('sl-icon');
                    icon.setAttribute('slot','prefix');
                    switch(item.type){
                        case "car":
                            icon.setAttribute('name','car-front');
                            break;
                        case "container":
                            icon.setAttribute('name','box');
                            break;
                        case "truck":
                            icon.setAttribute('name','truck');
                            break;
                    }
                    option.className = 'search-result-item';
                    // Usar un nombre descriptivo, con fallback al ID del objeto
                    option.textContent = item.info?.identificador?.nombre || item.id;
                    option.dataset.id = item.id; // Guardar el ID para la selección
                    option.appendChild(icon)
                    option.addEventListener('click', (e) => {
                        e.preventDefault(); // Evitar que el link navegue
                        const selectedObject = ObjAdministrator.totalObj[item.id];
                        if (selectedObject) userSelection.setObject(selectedObject);
                        
                        camera.moveCameraIndirectlyToObject(selectedObject)
                        resultsContainer.style.display = 'none'; // Ocultar al seleccionar
                        inputElement.value = ''; // Limpiar el buscador
                    });

                    resultsContainer.appendChild(option);
                });
            }
        });

        // Ocultar resultados si se hace clic fuera del buscador
        document.addEventListener('click', (e) => {
            if (!objSearcherContainer.contains(e.target as Node)) {
                resultsContainer.style.display = 'none';
            }
        });
    }
}