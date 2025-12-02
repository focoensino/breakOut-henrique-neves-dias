var tijolo,bola,raquete,estadoJogo,bordas,tijolos,vidas,pontuacao

function setup() {
  createCanvas(400, 400);
  
  estadoJogo= 'parado'
  
  montarJogo()

  

  
  
  bordas=createEdgeSprites()
  
}

function draw() {
  background(0);
  
  textSize(15)
  text('pontuação:  '+  pontuacao, 40, 25)
  text('vidas:'  + vidas, 300, 25)
    

  
  
  if(estadoJogo == 'parado'){
    
  tijolos.setVelocityYEach(0)
    
  bola.velocityX = 0
  bola.velocityY = 0
  bola.x = 200
  bola.y = 250
  
  raquete.velocityX = 0
  raquete.velocityY = 0
  raquete.x = 200
  raquete.y = 350
  
  textSize(20)
  text('pressione "ESPACO" para iniciar', 60, 200)
    
              if (keyDown("SPACE")){
               tijolos.setVelocityYEach(0.2)
                
                estadoJogo = "play";
                bola.velocityY = -6
                bola.velocityX = -7
      
              }
    
  }
  
  if(estadoJogo == 'play'){
    fimDeJogo()
    if(!tijolos[0]){
      
      textSize(25)
      text('PARABENS VOCE CONSEGUIU!' , 10, 220)
      
    }
    
    
    
     for (i = 0; i< 3; i ++) {
       
       bola.bounceOff(bordas[i]);
     }
    
    if(keyDown('left')){
      raquete.velocityX = -6
    }
    
    if(keyDown('right')){
      raquete.velocityX = +6
    }
    
    raquete.collide(bordas)
    
    bola.bounceOff(raquete)
    
    bola.bounceOff(tijolos, removerTijolo)
    
    
    if(tijolo.isTouching(bordas[3])){
      estadoJogo = 'gamerOver'  
    }
}  
  if (estadoJogo == 'gameOver') {
    tijolos.destroyEach();

    textSize(30);
    text('GAME OVER', 110, 220);
    textSize(20 );
    text('Aperte R para iniciar', 110, 250);

    bola.remove();
    raquete.remove();

    if (keyDown("r")) {
      estadoJogo = 'parado';
      montarJogo();
    }
  }
  drawSprites()
}


function fimDeJogo() {
  if (bola.y > 400) {
    vidas--;

    if (vidas < 1) {
      estadoJogo = 'gameOver';
    } else {
      estadoJogo = 'parado';
    }
  }
}
  

function removerTijolo(bola,tijolo){
  
  tijolo.remove();
  pontuacao++;
  
}


  function montarJogo(){
    
  tijolos = createGroup()
    
  pontuacao = 0
  vidas = 3
  
  criarLinha(0, 'red')
  criarLinha(29, 'blue')
  criarLinha(29+29, 'yellow')
  criarLinha(29+29+29, 'green')
  
  bola=createSprite(200,250,20,20)
  bola.shapeColor='white'
  
  raquete=createSprite(200,350,120,10)
  raquete.shapeColor='white'
}

function criarLinha(y, cor) {
  for (var i = 0; i <= 5; i++) {
    tijolo = createSprite(65 + 54 * i, 50 + y, 50, 25);
    tijolo.shapeColor = cor;
    tijolos.add(tijolo);
  }
}
