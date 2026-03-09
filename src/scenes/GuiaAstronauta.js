
// Cena do Guia: apresenta o mapa com a base, o cientista e a NASA,
// permitindo o astronauta se mover ao clicar nos elementos necessarios.
export default class GuiaAstronauta extends Phaser.Scene{
    constructor() {
        super({ key: 'GuiaAstronauta' });
    }
    //carrega as imagens estáticas e o sprisheet do astronauta
    preload() {
    this.load.image('nave', 'style/assets/nves.png');
    this.load.image('base', 'style/assets/base.png');
    this.load.image('nasa', 'style/assets/nasa.png');
    this.load.image('fundo', 'style/assets/fundo_terra.png');
    this.load.image('caminho', 'style/assets/caminho.png');
    this.load.image('cientista', 'style/assets/cientista.png');
    this.load.spritesheet('astronauta', 'style/assets/spritesheet_astronauta.png', {
        frameWidth: 199.5,
        frameHeight: 390,
        });
    }

// Monta o cenário: fundo, caminho, base, NASA, nave, cientista e astronauta.
    create() {
        this.add.image(window.innerWidth/2, window.innerHeight/2, 'fundo').setDisplaySize(window.innerWidth, window.innerHeight).setDepth(-1);
        this.add.image(900, 620, 'caminho');
        this.nasa = this.add.image(1300, 400, 'nasa').setScale(0.85);
        this.add.image(200, 720, 'base').setScale(0.65);
        this.cientista = this.add.image(1000, 640, 'cientista').setScale(0.25).setInteractive();
        this.nave = this.add.image(200, 420, 'nave').setScale(0.4);
        this.nave.angle = 0;
        this.astronauta = this.add.sprite(740, 800, 'astronauta').setScale(0.6);
        // Animação de caminhada usando frames 0 a 7 do sprisheet, em loop infinito
        this.anims.create({
            key: 'andar',
            frames: this.anims.generateFrameNumbers ('astronauta', {start: 0, end: 7}),
            frameRate: 7,
            repeat: -1   // -1= loop infinito
        })
        //frame inicial do astronauta (parado)
        this.astronauta.setFrame(2);
        // Clique na NASA: astronauta caminha até ela
        this.nasa.on('pointerdown', () => {
            const destinoX = this.nasa.x - 50;
            const destinoY = this.nasa.y + 150;
        //Vira o astronauta na direção do destino
            if (destinoX < this.astronauta.x) {
                this.astronauta.setFlipX(true);
            } else {
                this.astronauta.setFlipX(false);
            }
            this.astronauta.play('andar');
            this.tweens.add({
                targets: this.astronauta,
                x: destinoX,
                y: destinoY,
                duration: 2000,
        // Demonstra o que acontecerá pós a conclusão do clique na Nasa
                onComplete: () => {
                    this.astronauta.anims.stop();
                    this.astronauta.setFrame(2);
                    this.scene.start('lousa')
                }
            });
        });
        // Clique na cientista: astronauta caminha até ela, recebe intruções e libera a NASA.
        this.cientista.on('pointerdown', () => {
            const destinoX = this.cientista.x + 80;
            const destinoY = this.cientista.y;

            if (destinoX < this.astronauta.x) {
                this.astronauta.setFlipX(true);
            } else {
                this.astronauta.setFlipX(false);
            }
            this.astronauta.play('andar');
            this.tweens.add({
                targets: this.astronauta,
                x: destinoX,
                y: destinoY,
                duration: 2000,
        // Faz o astronauta liberar a Nasa para o proximo passo, onComplete é quando termina a ação.
                onComplete: () => {
                    this.astronauta.setFlipX(true);
                    this.astronauta.anims.stop();
                    this.astronauta.setFrame(2);
                    this.nasa.setInteractive();
                }
            });
        });
    }
}
