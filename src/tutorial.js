var jogoAtivo = false;
var cronometroMeteoros;
var cronometroFinal;
var nave;
var meteoros;

var config = { 
    type: Phaser.AUTO, 
    // captura a largura e altura da janela do navegador
    width: window.innerWidth, 
    height: window.innerHeight, 
    transparent: true,
    physics: { 
        default: 'arcade',
        arcade: { debug: false }
    },
    // escala para responsividade
    scale: {
        mode: Phaser.Scale.FIT, // ajusta o jogo para caber na tela
        autoCenter: Phaser.Scale.CENTER_BOTH // centraliza vertical e horizontalmente
    },
    scene: { 
        preload: preload, 
        create: create, 
        update: update 
    }
};

var game = new Phaser.Game(config);

function preload() {
    this.load.image('nave', 'style/assets/nave.png');
    this.load.image('meteoro', 'style/assets/meteoro.png');
}

function create() {
    // posiciona a nave na esquerda, centralizada na vertical 
    nave = this.physics.add.image(150, 300, 'nave');
    nave.setScale(0.18); 
    nave.setCollideWorldBounds(true);
    nave.setVisible(false); // Fica invisível até o modal fechar

    // grupo para os meteoros
    meteoros = this.physics.add.group();

    // função chamada pelo botão do modal no html
    this.comecarJogo = function() {
        if (!jogoAtivo) {
            jogoAtivo = true;
            
            // define a posição inicial da nave
            nave.setPosition(150, 300);
            nave.setVisible(true);

            // Cria meteoros a cada 1 segundo e meio
            cronometroMeteoros = this.time.addEvent({
                delay: 1500,
                callback: lancarMeteoro,
                callbackScope: this,
                loop: true
            });

            cronometroFinal = this.time.delayedCall(20000, function() {
                window.location.href = "chegada_terra.html"; 
            }, [], this);
        }
    };

}

function update() {
    if (jogoAtivo) {
        // a nave segue o mouse 
        // 0.1 define a velocidade de acompanhamento 
        nave.x = Phaser.Math.Linear(nave.x, this.input.x, 0.1);
        nave.y = Phaser.Math.Linear(nave.y, this.input.y, 0.1);

        // Destrói meteoros que saem da tela à esquerda
        meteoros.getChildren().forEach(meteoro => {
            if (meteoro.x < -100) {
                meteoro.destroy();
            }
        });
    }
}

function lancarMeteoro() {
    // nascem fora da tela à direita, em uma altura Y aleatória
    var yAleatorio = Phaser.Math.Between(50, 550);
    var meteoro = meteoros.create(1100, yAleatorio, 'meteoro');
    meteoro.setScale(0.2); 

    // Movimento constante da direita para a esquerda
    // Velocidade negativa no eixo X faz ele ir para a esquerda
    var velocidadeX = Phaser.Math.Between(-200, -400);
    meteoro.setVelocityX(velocidadeX);

    // Adiciona uma rotação aleatória para parecer uma pedra no espaço
    meteoro.setAngularVelocity(Phaser.Math.Between(-150, 150));
}
