import "./style/JSONVisualizer.css";
import "./style/objectInfo.css";
import "./style/wartherInfo.css";
import "./style/cameraInfo.css";

export class JSONVisualizer {
  private container: HTMLElement;
  public objectLastValue:any = {}

  /**
   * Constructor del visualizador de objetos
   * @param containerId - ID del elemento HTML donde se visualizará el objeto
   */
  constructor(containerId: string) {
    const element = document.getElementById(containerId);
    if (!element) {
      throw new Error(`No se encontró el elemento con ID: ${containerId}`);
    }
    this.container = element;
  }

  /**
   * Visualiza un objeto en el contenedor
   * @param obj - El objeto a visualizar
   * @param title - Título opcional para la visualización
   */
  public visualize(obj: any, title?: string): void {
    if(JSON.stringify(this.objectLastValue) === JSON.stringify(obj))  return 
    this.objectLastValue = JSON.parse(JSON.stringify(obj))
    this.container.innerHTML = '';
    
    if (title) {
      const titleElement = document.createElement('h3');
      titleElement.textContent = title;
      titleElement.className = 'object-visualizer-title';
      this.container.appendChild(titleElement);
    }
    
    if (typeof obj === 'object' && obj !== null) {
      const rootNode = document.createElement('div');
      rootNode.className = 'object-visualizer-root';
      
      if (Array.isArray(obj)) {
        this.renderArray(obj, rootNode);
      } else {
        this.renderObject(obj, rootNode);
      }
      this.container.appendChild(rootNode);
    } else {
      const valueNode = this.createPrimitiveNode(obj, 'Valor');
      this.container.appendChild(valueNode);
    }
  }
  
  /**
   * Renderiza un objeto en el contenedor especificado
   */
  private renderObject(obj: object, container: HTMLElement): void {
    Object.entries(obj).forEach(([key, value]) => {
      const entryNode = document.createElement('div');
      entryNode.className = 'object-visualizer-entry';
      
      const keyEl = document.createElement('span');
      keyEl.className = 'object-visualizer-key';
      keyEl.textContent = key + ': ';
      entryNode.appendChild(keyEl);
      
      if (value === null || value === undefined || typeof value !== 'object') {
        const valueEl = this.createValueElement(value);
        entryNode.appendChild(valueEl);
      } else {
        const childContainer = document.createElement('div');
        childContainer.className = 'object-visualizer-children';
        
        if (Array.isArray(value)) {
          this.renderArray(value, childContainer);
        } else {
          this.renderObject(value, childContainer);
        }
        
        entryNode.appendChild(childContainer);
      }
      
      container.appendChild(entryNode);
    });
  }
  
  /**
   * Renderiza un array en el contenedor especificado
   */
  private renderArray(array: any[], container: HTMLElement): void {
    array.forEach((item, index) => {
      const entryNode = document.createElement('div');
      entryNode.className = 'object-visualizer-entry';
      
      const keyEl = document.createElement('span');
      keyEl.className = 'object-visualizer-key';
      keyEl.textContent = index + ': ';
      entryNode.appendChild(keyEl);
      
      if (item === null || item === undefined || typeof item !== 'object') {
        const valueEl = this.createValueElement(item);
        entryNode.appendChild(valueEl);
      } else {
        const childContainer = document.createElement('div');
        childContainer.className = 'object-visualizer-children';
        
        if (Array.isArray(item)) {
          this.renderArray(item, childContainer);
        } else {
          this.renderObject(item, childContainer);
        }
        
        entryNode.appendChild(childContainer);
      }
      
      container.appendChild(entryNode);
    });
  }
  
  /**
   * Crea un elemento para un valor primitivo
   */
  private createPrimitiveNode(value: any, key: string): HTMLElement {
    const node = document.createElement('div');
    node.className = 'object-visualizer-entry';
    
    const keyEl = document.createElement('span');
    keyEl.className = 'object-visualizer-key';
    keyEl.textContent = key + ': ';
    node.appendChild(keyEl);
    
    const valueEl = this.createValueElement(value);
    node.appendChild(valueEl);
    
    return node;
  }
  
  /**
   * Crea un elemento para representar un valor primitivo
   */
  private createValueElement(value: any): HTMLElement {
    const type = this.getType(value);
    const valueEl = document.createElement('span');
    valueEl.className = `object-visualizer-value object-visualizer-${type}`;
    
    if (type === 'string') {
      valueEl.textContent = `${value}`;
    } else if (type === 'null') {
      valueEl.textContent = 'null';
    } else if (type === 'undefined') {
      valueEl.textContent = 'undefined';
    } else {
      valueEl.textContent = String(value);
    }
    
    return valueEl;
  }

  /**
   * Determina el tipo del valor proporcionado
   * @param value - El valor para determinar su tipo
   * @returns El tipo como string
   */
  private getType(value: any): string {
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    if (Array.isArray(value)) return 'array';
    return typeof value;
  }
}
export const JSONVisualizer_SelectedInfo = new JSONVisualizer('objectInfo');
export const JSONVisualizer_WeatherInfo = new JSONVisualizer('weatherInfo');
export const JSONVisualizer_CameraInfo = new JSONVisualizer('cameraInfo');