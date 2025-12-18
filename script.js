const mainMenu = document.getElementById('mainMenu');
const gameContainer = document.getElementById('gameContainer');
const customPanel = document.getElementById('customPanel');
const contactPanel = document.getElementById('contactPanel');

const startBtn = document.getElementById('startBtn');
const customBtn = document.getElementById('customBtn');
const contactBtn = document.getElementById('contactBtn');

const backCustomBtn = document.getElementById('backCustomBtn');
const backContactBtn = document.getElementById('backContactBtn');

const applyBtn = document.getElementById('applyBtn');
const carColorInput = document.getElementById('carColor');
const carTypeSelect = document.getElementById('carType');

const cameraBtn = document.getElementById('cameraBtn');

const gameCanvas = document.getElementById('gameCanvas');
const ctx = gameCanvas.getContext('2d');
gameCanvas.width = window.innerWidth;
gameCanvas.height = window.innerHeight;

let car = { x: gameCanvas.width/2-25, y: gameCanvas.height-150, width:50, height:100, color:'#ff0000', type:'car', speed:0, maxSpeed:5 };
let cameraMode = 0;
let keys = {};
window.addEventListener('keydown', e => keys[e.key] = true);
window.addEventListener('keyup', e => keys[e.key] = false);

startBtn.addEventListener('click', () => { mainMenu.classList.add('hidden'); gameContainer.classList.remove('hidden'); gameLoop(); });
customBtn.addEventListener('click', () => { mainMenu.classList.add('hidden'); customPanel.classList.remove('hidden'); });
applyBtn.addEventListener('click', () => { car.color = carColorInput.value; car.type = carTypeSelect.value; customPanel.classList.add('hidden'); mainMenu.classList.remove('hidden'); });
backCustomBtn.addEventListener('click', () => { customPanel.classList.add('hidden'); mainMenu.classList.remove('hidden'); });
contactBtn.addEventListener('click', () => { mainMenu.classList.add('hidden'); contactPanel.classList.remove('hidden'); });
backContactBtn.addEventListener('click', () => { contactPanel.classList.add('hidden'); mainMenu.classList.remove('hidden'); });
cameraBtn.addEventListener('click', () => { cameraMode = (cameraMode+1)%2; });

let traffic = [
    {x:100,y:-200,width:50,height:100,color:'blue',speed:3},
    {x:400,y:-500,width:50,height:100,color:'green',speed:4},
    {x:700,y:-800,width:50,height:100,color:'yellow',speed:2},
];

function gameLoop(){
    ctx.clearRect(0,0,gameCanvas.width,gameCanvas.height);
    if(keys['ArrowUp']||keys['w']) car.y-=car.maxSpeed;
    if(keys['ArrowDown']||keys['s']) car.y+=car.maxSpeed;
    if(keys['ArrowLeft']||keys['a']) car.x-=car.maxSpeed;
    if(keys['ArrowRight']||keys['d']) car.x+=car.maxSpeed;

    ctx.fillStyle='#555';
    ctx.fillRect(0,0,gameCanvas.width,gameCanvas.height);

    traffic.forEach(t=>{ t.y+=t.speed; if(t.y>gameCanvas.height) t.y=-200; ctx.fillStyle=t.color; ctx.fillRect(t.x,t.y,t.width,t.height); });

    ctx.fillStyle=car.color;
    let drawWidth = car.width;
    let drawHeight = car.height;
    if(car.type==='bus'){drawWidth=70;drawHeight=140;}
    if(car.type==='truck'){drawWidth=80;drawHeight=160;}
    if(cameraMode===0){ ctx.fillRect(car.x,car.y,drawWidth,drawHeight); } else { ctx.fillRect(car.x,car.y,drawWidth/2,drawHeight/2); }

    let time = new Date().getHours();
    if(time>=6&&time<=18){ ctx.fillStyle='rgba(255,255,255,0.1)'; } else { ctx.fillStyle='rgba(0,0,50,0.2)'; }

    requestAnimationFrame(gameLoop);
}
