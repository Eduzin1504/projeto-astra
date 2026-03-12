
// Cena do Guia: apresenta o mapa com a base, o cientista e a NASA,
// permitindo o astronauta se mover ao clicar nos elementos necessarios.
export default class GuiaAstronauta extends Phaser.Scene{
    constructor() {
        super({ key: 'GuiaAstronauta' });
    }
    //carrega as imagens estáticas e o sprisheet do astronauta
    preload() {
    this.load.image('nves', 'style/assets/nves.png');
    this.load.image('base', 'style/assets/base.png');
    this.load.image('nasa', 'style/assets/nasa.svg');
    this.load.image('fundo', 'style/assets/fundo_terra.png');
    this.load.image('caminho', 'style/assets/caminho.png');
    this.load.image('cientista', 'style/assets/cientista-frente.svg');
    this.load.spritesheet('astronauta', 'style/assets/spritesheet_astronauta.png', {
        frameWidth: 200,
        frameHeight: 390,
        });
    }

// Monta o cenário: fundo, caminho, base, NASA, nave, cientista e astronauta.
    create() {
        this.add.image(1280/2, 720/2, 'fundo').setDisplaySize(1280, 720).setDepth(-1);
        this.add.image(560, 500, 'caminho');
        this.nasa = this.add.image(1020, 250, 'nasa').setScale(0.5);
        this.add.image(170, 585, 'base').setScale(0.5);
        this.cientista = this.add.image(700, 450, 'cientista').setScale(0.28).setInteractive();
        this.nave = this.add.image(170, 395, 'nves').setScale(0.20);
        this.nave.angle = 0;
        this.astronauta = this.add.sprite(400, 600, 'astronauta').setScale(0.6);
        // Animação de caminhada usando frames 0 a 7 do sprisheet, em loop infinito
        this.anims.create({
            key: 'andar',
            frames: this.anims.generateFrameNumbers ('astronauta', {start: 0, end: 5}),
            frameRate: 7,
            repeat: -1   // -1= loop infinito
        })
        //frame inicial do astronauta (parado)
        this.astronauta.setFrame(2);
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
                    this.cientista2 = this.add.image(1100, 700, 'cientista').setScale(1.1).setDepth(11);
                    this.quadrado = this.add.rectangle(640, 400, 1200, 550, 0xffffff).setDepth(10).setStrokeStyle(4, 0x000000);
                    const textoCompleto = 'SEJA BEM VINDO À TERRA! SOU A ASTROFISICA JAMES, E IREI GUIÁ-LÓ EM SUA PROXIMA MISSÃO.\n\n\n\nPARA SEGUIR ADIANTE ENTRE NA BASE DA NASA!!!!\nESTOU LOGO ATRAS DE VOCÊ';
                    this.textoDialogo = this.add.text(100, 180, '', {
                        fontSize: '30px',
                        color: '#000000',
                        fontFamily: 'League Spartan',
                        fontStyle: 'bold',
                        wordWrap: { width: 1100 }
                    }).setDepth(12);

                    let i = 0;
                    this.eventoTexto = this.time.addEvent({
                        delay: 40,
                        repeat: textoCompleto.length - 1,
                        callback: () => {
                            this.textoDialogo.text += textoCompleto[i];
                            i++;
                        }
                    });
                    this.btnFechar = this.add.rectangle(1215, 135, 44, 44, 0xff4444).setDepth(11).setInteractive();
                    this.btnFecharTexto = this.add.text(1215, 135, 'X', { fontSize: '22px', color: '#ffffff', fontStyle: 'bold' }).setOrigin(0.5).setDepth(12);
                    this.btnFechar.on('pointerdown', () => {
                        this.eventoTexto.remove();
                        this.quadrado.destroy();
                        this.btnFechar.destroy();
                        this.btnFecharTexto.destroy();
                        this.cientista2.destroy();
                        this.textoDialogo.destroy();
                        this.nasa.setInteractive();
                    });
                }
            });
        });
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
                    this.scene.start('Lousa');
                }
            });
        });
    }
}
