import { isoToScreen } from "./tools/isoToScreen";

interface Barco {
    id: string;
    x: number;
    y: number;
  }
  
  const canvas = document.getElementById("portCanvas") as HTMLCanvasElement;
  const ctx = canvas.getContext("2d")!;
  const tileWidth = 32;
  const tileHeight = 16;
  let cameraX = 0;
  let cameraY = 0;
  let isDragging = false;
  let lastMouseX = 0;
  let lastMouseY = 0;
  let scale = 1;
  
  const tiles = {
    water: new Image(),
    dock: new Image(),
    boat: new Image(),
    land: new Image()
  };
  
  tiles.water.src = "public/tiles/water.png";
  tiles.dock.src = "public/tiles/dock.png";
  tiles.boat.src = "public/tiles/boat.png";
  tiles.land.src = "public/tiles/land.png";
  
const waterLevel =2 // max level 5
// let filaBase =[]
// for (let index = 0; index < columnas; index++) {filaBase.push("water") }
// let mapaBase:any = []
// for (let fila = 0; fila < filas; fila++) {
//     let tmp = [...filaBase]
//     for (let puerto = 0; puerto < puertos; puerto++) {
//         if(fila<=puertoLenght){
//             tmp[1+puerto*5 +1] = "dock"
//             tmp[1+puerto*5 +2] = "dock"
//         }
//     }
//     mapaBase.push(tmp)
// }
let baseMap01 = [
    ["dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock"],
    ["dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock"],
    [ null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock"],
    [ null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock"],
    [ null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock"],
    [ null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock"],
    [ null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
];

let baseMap02 = [
    ["dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock"],
    ["dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock","dock"],
    [ null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock"],
    [ null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock"],
    [ null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock"],
    [ null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock"],
    [ null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock", null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
    [ null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null , null ,"dock","dock"],
];

  let barcos: Barco[] = [];
  
//   function isoToScreen(x: number, y: number): [number, number] {
//     //const screenX = (x - y) * tileWidth / 2 + canvas.width / 2;
//     //const screenY = (x + y) * tileHeight / 2 +100;
//     const baseX = (x - y) * tileWidth / 2;
//     const baseY = (x + y) * tileHeight / 2;
//     const screenX = (baseX - cameraX) * scale + canvas.width / 2;
//     const screenY = (baseY - cameraY) * scale ;
//     return [screenX, screenY];
//   }
  
  function drawAll(maxLevel:number=5) {
    const scaledTileWidth = tileWidth * scale;
    const scaledTileHeight = tileHeight*2 * scale;
    //draw water and port
    for (let actualLevel = 0; actualLevel <= maxLevel; actualLevel++) {
        for (let y = 0; y < baseMap01.length; y++) {
          for (let x = 0; x < baseMap01[y].length; x++) {
            const tipo = baseMap01[y][x]===null?"water":baseMap01[y][x];
            const [sx, sy] = isoToScreen({x, y},{width:tileWidth , height:tileHeight},{x:cameraX,y:cameraY},scale,canvas);
            const tile = tiles[tipo as keyof typeof tiles];

            if(["boat","water",null].includes(tipo)  && waterLevel-1<actualLevel) continue
            if(tipo === "boat"){
                // ctx.drawImage(
                //     tiles.water,
                //     sx - scaledTileWidth / 2,
                //     sy - (tileHeight / 2 + (tileHeight/2)*actualLevel),
                //     scaledTileWidth,
                //     scaledTileHeight
                //   );
                ctx.drawImage(tiles.water,
                    sx - scaledTileWidth / 2,
                    sy - scaledTileHeight - ((tileHeight / 2)  * actualLevel) *scale ,
                    scaledTileWidth ,
                    scaledTileHeight 
                );
                //ctx.drawImage(tiles.water, sx, sy - ((waterLevel+1)*(tileHeight/2))); //water
                //ctx.drawImage(tiles.boat, sx, sy - ((waterLevel+2)*(tileHeight/2))); //boat
                ctx.drawImage(tiles.boat, 
                    sx - scaledTileWidth / 2,
                    sy - scaledTileHeight - ((tileHeight / 2)  * actualLevel) *scale ,
                    scaledTileWidth ,
                    scaledTileHeight )

                continue
            }
            // ctx.drawImage(tile, 
            //     sx, 
            //     sy  - (tileHeight / 2 + (tileHeight/2)*actualLevel)
            
            
            // );
            ctx.drawImage(
                ["boat","water",null].includes(tipo)?tiles.water:tile,
                sx - scaledTileWidth / 2,
//              sy - (tileHeight / 2 + (tileHeight/2)*actualLevel),
                sy - scaledTileHeight - ((tileHeight / 2)  * actualLevel) *scale ,

                scaledTileWidth ,
                scaledTileHeight 
              );
            // ctx.drawImage(tile, 
            //     sx- scaledTileWidth, 
            //     sy  - (tileHeight / 2 + (tileHeight/2)*actualLevel)- scaledTileHeight,
            //     scaledTileWidth,
            //     scaledTileHeight - (tileHeight / 2 + (tileHeight/2)*actualLevel)
            
            // );
            // ctx.drawImage(
            //     tile,
            //     sx - scaledTileWidth / 2,  // centrado
            //     sy - scaledTileHeight / 2 , // ajustamos verticalmente
            //     scaledTileWidth,
            //     scaledTileHeight
            //   );
        }
      }
    }
    //draw boats
    // for (let y = 0; y < baseMap01.length; y++) {
    //     for (let x = 0; x < baseMap01[y].length; x++) {
    //     const scaledTileWidth = tileWidth * scale;
    //     const scaledTileHeight = tileHeight*2 * scale;
    //     const tipo = baseMap01[y][x]===null?"water":baseMap01[y][x];
    //     const [sx, sy] = isoToScreen({x, y},{width:tileWidth , height:tileHeight},{x:cameraX,y:cameraY},scale,canvas);
    //     if(tipo==="boat")
    //     ctx.drawImage(tiles.boat,
    
    //         sx - scaledTileWidth / 2,
    //         sy - (tileHeight / 2 + (tileHeight/2)*waterLevel),
    //         scaledTileWidth,
    //         scaledTileHeight
    
    //     )
    // }}
  }

  function drawPort(level:number = 3) {
    let port = [
    ["dock", "dock", "dock", "dock", "dock", "dock", "dock","dock", "dock", "dock", "dock", "dock", "dock", "dock", "dock"],
    [ null , null , "dock" , "dock", null  , null  , null  ,"dock", "dock", null  , null, "dock", "dock",   null,   null],
    [ null , null , "dock" , "dock", null  , null  , null  ,"dock", "dock", null  , null, "dock", "dock",   null,   null],
    [ null , null , "dock" , "dock", null  , null  , null  ,"dock", "dock", null  , null, "dock", "dock",   null,   null],
    [ null , null , "dock" , "dock", null  , null  , null  ,"dock", "dock", null  , null, "dock", "dock",   null,   null],
    [ null , null , "dock" , "dock", null  , null  , null  ,"dock", "dock", null,   null, "dock", "dock",   null,   null],
    [ null , null , null   , null  , null  , null  , null  , null , null  , null  , null, null  , null  , null  , null],
    [ null , null , null   , null  , null  , null  , null  , null , null  , null  , null, null  , null  , null  , null],
    [ null , null , null   , null  , null  , null  , null  , null , null  , null  , null, null  , null  , null  , null],
    [ null , null , null   , null  , null  , null  , null  , null , null  , null  , null, null  , null  , null  , null],
  ];
  
    for (let y = 0; y < port.length; y++) {
      for (let x = 0; x < port[y].length; x++) {
        const tipo = port[y][x]
        if(tipo=== null) continue
        const [sx, sy] = isoToScreen({x, y},{width:tileWidth , height:tileHeight},{x:cameraX,y:cameraY},scale,canvas);
        const tile = tiles[tipo as keyof typeof tiles];
        for (let wtLevel = 0; wtLevel < level; wtLevel++) {
            ctx.drawImage(tile, sx, sy - (tileHeight / 2 + (tileHeight/2)*wtLevel));    
        }
      }
    }
  }
  type boat={id:string,x:number,y:number,length?:number,width?:number}
  function addBoats(boats:boat[]){
    boats.map((boat:boat)=>{
        if(baseMap01[boat.y][boat.x] === null)
            baseMap01[boat.y][boat.x] = "boat"
    })
  }

  async function fetchBoats() {
    try {
      const res = await fetch("http://localhost:3000/barcos");
      barcos = await res.json();
    } catch (err) {
      console.error("Error obteniendo barcos", err);
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(0, 0);
    ctx.scale(scale, scale);


    drawAll();
    ctx.restore();

    //drawPort(3)
    //drawBoats();
  }
  
  async function loop() {
    //await fetchBoats();
    let barcos= [
        { id: "b1", x: 0, y:2,  size: { width: 1, height: 1 }},
        { id: "b2", x: 13, y:3,  size: { width: 1, height: 1 }},

        { id: "b3", x: 5, y: 2,  size: { width: 1, height: 1 }},

        { id: "b4", x: 11, y: 2,  size: { width: 1, height: 1 }},
        { id: "b5", x: 8, y: 10,  size: { width: 1, height: 1 }},

      ]
    addBoats(barcos)
    draw();
    setTimeout(loop, 1000/30); // actualiza cada 3 segundos
    //   1000/30 ///30 frtames por segundo
  }
  canvas.addEventListener("mousedown", (e) => {
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });
  
  canvas.addEventListener("mousemove", (e) => {
    if (isDragging) {
      const dx = (e.clientX - lastMouseX) / scale;
      const dy = (e.clientY - lastMouseY) / scale;
      cameraX -= dx;
      cameraY -= dy;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    }
  });
  canvas.addEventListener("mouseup", () => {
    isDragging = false;
  });
  
  canvas.addEventListener("mouseleave", () => {
    isDragging = false;
  });
//   canvas.addEventListener("wheel", (e) => {
//     e.preventDefault();
//     const zoomSpeed = 0.001;
//     const delta = e.deltaY * zoomSpeed;
//     const newScale = scale - delta;
  
//     scale = Math.min(Math.max(newScale, 0.5), 3); // Limitar entre 0.5x y 3x
//   });

  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    
    // 1. Obtener coordenada del mouse relativa al canvas
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
  
    // 2. Calcular coordenadas del mundo antes del zoom
    const worldX = (mouseX - canvas.width / 2) / scale + cameraX;
    const worldY = (mouseY) / scale + cameraY;
  
    // 3. Cambiar scale
    const zoomSpeed = 0.001;
    const delta = e.deltaY * zoomSpeed;
    const newScale = Math.min(Math.max(scale - delta, 0.5), 3);
  
    // 4. Calcular nuevo cameraX y cameraY para mantener el mismo mundoX/worldY bajo el mouse
    cameraX = worldX - (mouseX - canvas.width / 2) / newScale;
    cameraY = worldY - (mouseY) / newScale;
  
    // 5. Actualizar scale
    scale = newScale;
  });
  Promise
    .all(Object.values(tiles).map((img:any) => new Promise(res => img.onload = res)))
    .then(() => loop());