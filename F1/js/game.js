// simples runner F1 vermelho/preto
const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
const startBtn = document.getElementById('startBtn');
let running = false;
let playerY = cv.height - 100;
let lane = 1;
const lanes = 3;
const laneW = 280 / lanes;

startBtn.onclick = ()=>{
    document.getElementById('startPanel').style.display='none';
    running=true;
    requestAnimationFrame(loop);
};

function loop(){
    ctx.clearRect(0,0,cv.width,cv.height);
    // pista
    ctx.fillStyle='#1b213f';
    ctx.fillRect(40,0,280,cv.height);
    // linhas das pistas
    ctx.strokeStyle='#ff1744';
    ctx.lineWidth=3;
    ctx.setLineDash([20,20]);
    for(let i=1;i<lanes;i++){
        ctx.beginPath();
        ctx.moveTo(40+i*laneW,0);
        ctx.lineTo(40+i*laneW,cv.height);
        ctx.stroke();
    }
    ctx.setLineDash([]);
    // carro jogador
    const x=40+lane*laneW-laneW/2;
    ctx.fillStyle='#ff1744';
    ctx.fillRect(x-12,playerY-24,24,48);
    if(running) requestAnimationFrame(loop);
}

// controles simples teclado
window.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft') lane=Math.max(0,lane-1);
    if(e.key==='ArrowRight') lane=Math.min(lanes-1,lane+1);
});
