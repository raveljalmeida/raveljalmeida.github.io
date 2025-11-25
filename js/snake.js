window.onload = function(){

    const vel = 1;
    let vx = 0, vy = 0;
    let px = 10, py = 15;
    const tp = 20, qp = 20;
    let applex = 15, appley = 15;
    let trail = [];
    let tail = 2;
    let teste = 100;
    let lastKeyPressed = "";
    let pontoi = 0;

    
    const area = document.getElementById('area');
    const pontos = document.getElementById('pontos');
    const easy = document.getElementById('js-easy');
    const middle = document.getElementById('js-middle');
    const hard = document.getElementById('js-hard');
    const ctx = area.getContext("2d");

    document.addEventListener("keydown", keyPush);
    window.addEventListener("keydown", function(e) {
        if([32,37,38,39,40].indexOf(e.keyCode) > -1) e.preventDefault();
    }, false);

    function keyPush(e){
        switch (e.keyCode){
            case 37: if(lastKeyPressed!="right"){vx=-vel; vy=0; lastKeyPressed="left"} break;
            case 38: if(lastKeyPressed!="down"){vx=0; vy=-vel; lastKeyPressed="up"} break;
            case 39: if(lastKeyPressed!="left"){vx=vel; vy=0; lastKeyPressed="right"} break;
            case 40: if(lastKeyPressed!="up"){vx=0; vy=vel; lastKeyPressed="down"} break;
        }
    }

    function game(){
        px += vx; py += vy;
        if(px<0) px=qp-1;
        if(px>qp-1) px=0;
        if(py<0) py=qp-1;
        if(py>qp-1) py=0;

        ctx.fillStyle="#820AD1";
        ctx.fillRect(0,0,area.width,area.height);

        ctx.fillStyle="#00FF7F";
        ctx.fillRect(applex*tp, appley*tp, tp,tp);

        for(let i=0;i<trail.length;i++){
            ctx.fillStyle="#FFA500";
            ctx.strokeStyle="#004346";
            ctx.fillRect(trail[i].x*tp,trail[i].y*tp,tp,tp);
            ctx.strokeRect(trail[i].x*tp,trail[i].y*tp,tp,tp);

            if(trail[i].x==px && trail[i].y==py){
                vx=vy=0;
                tail=2;
                pontoi=0;
                teste = 100;
            }
        }

        trail.push({x:px,y:py});
        while(trail.length>tail) trail.shift();

        if(applex==px && appley==py){
            tail++;
            applex = Math.floor(Math.random()*qp);
            appley = Math.floor(Math.random()*qp);
            pontos.innerHTML = ++pontoi;
            teste = Math.max(20, teste-2);
        }

        setTimeout(game, teste);
    }

    game();
}
