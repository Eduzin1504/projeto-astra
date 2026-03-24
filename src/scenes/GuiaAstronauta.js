import modal from '../components/modal.js';
import instrucaoGuiaAstronauta from '../mensagens/instrucao_guia_astronauta.js';
// Cena do Guia: apresenta o mapa com a base, o cientista e a NASA,
import Slide from '../components/slide.js';
// permitindo o astronauta se mover ao clicar nos elementos necessarios.
export default class GuiaAstronauta extends Phaser.Scene{
    constructor() {
        super({ key: 'GuiaAstronauta' });
    }

    preload() {
    this.load.image('nves', 'style/assets/nves.png');
    this.load.image('pause', 'style/assets/botao_pause.svg');
    this.load.image('direita', 'style/assets/seta_direita.png');
    this.load.image('esquerda', 'style/assets/seta_esquerda.png');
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

    create() {
        const { width, height } = this.scale;

        // --- BOTÃO PAUSE ---
        this.pause = this.add.image(width * 0.953, height * 0.903, 'pause').setScale(0.1).setInteractive().setDepth(100);
        this.pause.on('pointerdown', () => {
            this.scene.launch('Pause', { cenaAnterior: 'GuiaAstronauta' });
            this.scene.sleep();
        });

        // --- CORREÇÃO APENAS NA POSIÇÃO E TAMANHO DO TEXTO/SLIDE ---
        this.slide = new Slide(
            this,
            width * 0.031,      // x
            height * 0.083,     // y
            width * 0.922,      // largura
            height * 0.833,     // altura
            32,                 // curva
            [
                '\nSOU A ASTROFÍSICA JAMES, E IREI GUIÁ-LO EM SUA PRÓXIMA MISSÃO.\n\n\nPARA SEGUIR ADIANTE CLIQUE NA BASE DA NASA!\n\nESTOU LOGO ATRÁS DE VOCÊ.'
            ],
            [
                'SEJA BEM-VINDO À TERRA!'
            ],
            width * 0.10,       // xTexto
            height * 0.25,      // yTexto
            width * 0.75,       // yLimite (Wrap do texto)
            width * 0.5,        // xTitulo
            height * 0.18,      // yTitulo
            width * 0.75,       // xPlay (Direita)
            height * 0.81,      // yPlay (Y Direita)
            width * 0.18,       // xBotao (Esquerda)
            height * 0.795,      // yBotao (Y Esquerda - Alinhado)
            () => { 
                this.slide.visivel(false); 
                this.mostrarCenario(true); 
                if(this.cientista2) this.cientista2.setVisible(false); 
            } // Callback de encerramento
        );

        // --- CENÁRIO (MANTIDO CONFORME ORIGINAL) ---
        this.fundo = this.add.image(width / 2, height / 2, 'fundo').setDisplaySize(width, height).setDepth(-1);
        this.caminho = this.add.image(width * 0.44, height * 0.69, 'caminho');
        this.nasa = this.add.image(width * 0.80, height * 0.35, 'nasa').setScale(0.5);
        this.base = this.add.image(width * 0.13, height * 0.81, 'base').setScale(0.5);
        this.cientista = this.add.image(width * 0.55, height * 0.63, 'cientista').setScale(0.3).setInteractive();
        this.nave = this.add.image(width * 0.13, height * 0.55, 'nves').setScale(0.20);
        this.astronauta = this.add.sprite(width * 0.31, height * 0.83, 'astronauta').setScale(0.6);

        this.cena = this.add.container(0, 0, [this.fundo, this.caminho, this.cientista, this.base, this.nasa, this.nave, this.astronauta]);

        // --- LÓGICA DE MOVIMENTO E ANIMAÇÃO ---
        if (!this.anims.exists('andar')) {
            this.anims.create({
                key: 'andar',
                frames: this.anims.generateFrameNumbers('astronauta', { start: 0, end: 5 }),
                frameRate: 7,
                repeat: -1
            });
        }
        this.astronauta.setFrame(2);

        this.cientista.on('pointerdown', () => {
            const destinoX = this.cientista.x + 80;
            const destinoY = this.cientista.y;

            if (destinoX < this.astronauta.x) this.astronauta.setFlipX(true);
            else this.astronauta.setFlipX(false);
            
            this.astronauta.play('andar');
            this.tweens.add({
                targets:  this.astronauta,
                x: destinoX,
                y: destinoY,
                duration: 2000,
                onComplete: () => {
                    this.astronauta.stop();
                    this.astronauta.setFrame(2);
                    // Imagem ampliada da cientista exibida dentro do painel de diálogo
                    this.cientista2 = this.add.image(1175, 700, 'cientista').setScale(1.1).setDepth(11);
                    this.slide.visivel(true); 
                    this.mostrarCenario(false);
                    this.nasa.setInteractive();
                }
            });
        });

        this.nasa.on('pointerdown', () => {
            this.astronauta.play('andar');
            this.tweens.add({
                targets: this.astronauta,
                x: this.nasa.x - 50,
                y: this.nasa.y + 150,
                duration: 2000,
                onComplete: () => {
                    this.scene.start('Lousa');
                }
            });
        });

        this.events.on('atualizarFonte', () => {
            if (this.slide) {
                this.slide.atualizarTamanho();
            }
        });

    }

    mostrarCenario(mostrar) {
        this.cena.setVisible(mostrar);
    }
}
