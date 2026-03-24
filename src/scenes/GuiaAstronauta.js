import modal from '../components/modal.js';
import config from '../global/config.js';
import instrucaoGuiaAstronauta from '../mensagens/instrucao_guia_astronauta.js';
// Cena do Guia: apresenta o mapa com a base, o cientista e a NASA,
import Slide from '../components/slide.js';
// permitindo o astronauta se mover ao clicar nos elementos necessarios.
export default class GuiaAstronauta extends Phaser.Scene{
    constructor() {
        super({ key: 'GuiaAstronauta' });
    }
    //carrega as imagens estáticas e o sprisheet do astronauta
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

// Monta o cenário: fundo, caminho, base, NASA, nave, cientista e astronauta.
    create() {
        this.pause = this.add.image(1150, 120, 'pause').setScale(0.1).setInteractive().setDepth(100);

        this.slide = new Slide(this, 40, 60, 1180, 600, 32, 
            ['\n\nSOU A ASTROFISICA JAMES, E IREI GUIÁ-LÓ EM SUA PROXIMA MISSÃO.\n\n\nPARA SEGUIR ADIANTE CLIQUE NA BASE DA NASA!\n\nESTOU LOGO ATRAS DE VOCÊ.'],
            ['SEJA BEM VINDO À TERRA!'],
            140, 180, 800, 630, 180, 960, 620, 90, 90, () => {this.slide.visivel(false); this.mostrarCenario(true); this.cientista2.setVisible(false)});
            
        // Fundo do cenário: imagem da Terra cobrindo toda a tela
        this.fundo = this.add.image(1280/2, 720/2, 'fundo').setDisplaySize(1280, 720).setDepth(-1);
        // Caminho entre a nave/base e a NASA
        this.caminho = this.add.image(560, 500, 'caminho');
        // NASA: começa sem interatividade; é liberada após o diálogo com a cientista
        this.nasa = this.add.image(1020, 250, 'nasa').setScale(0.5);
        // Base de pouso do astronauta
        this.base = this.add.image(170, 585, 'base').setScale(0.5);
        // Cientista: interativa desde o início para iniciar o diálogo
        this.cientista = this.add.image(700, 450, 'cientista').setScale(0.3).setInteractive();
        // Nave pousada ao lado da base, com ângulo inicial zerado (sem inclinação)
        this.nave = this.add.image(170, 395, 'nves').setScale(0.20);
        this.nave.angle = 0;
        // Sprite do astronauta posicionado próximo à nave
        this.astronauta = this.add.sprite(400, 600, 'astronauta').setScale(0.6);
        // Carrega os modais no jogo
        this.modal = new modal(this, 1000, 480, 2, 2);
        this.modal.container.setDepth(20);
        this.modal.enableOverlay();

        // Exibe instrução inicial antes da cena começar
        this.cientista.disableInteractive();
        this.mostrarInstrucao();
        this.modal.show();

        // Animação de caminhada usando frames 0 a 7 do sprisheet, em loop infinito
        this.anims.create({
            key: 'andar',
            frames: this.anims.generateFrameNumbers ('astronauta', {start: 0, end: 5}),
            frameRate: 7,
            repeat: -1   // -1= loop infinito
        });

        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //ele começa a tela de configuração e guarda o valor da cena anterior
            this.scene.launch('Pause', { cenaAnterior: 'GuiaAstronauta' });
            //a tela anterior é "guardada"
            this.scene.sleep();
        });
        
        //frame inicial do astronauta (parado)
        this.astronauta.setFrame(2);
        // Clique na cientista: astronauta caminha até ela, recebe intruções e libera a NASA.
        this.cena = this.add.container(0, 0, [this.fundo, this.caminho, this.cientista, this.base, this.nasa, this.nave, this.astronauta,]);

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
        // Executado ao término do movimento: para a animação e exibe o diálogo com a cientista
                onComplete: () => {
                    this.astronauta.setFlipX(true);
                    this.astronauta.anims.stop();
                    this.astronauta.setFrame(2);
                    // Imagem ampliada da cientista exibida dentro do painel de diálogo
                    this.cientista2 = this.add.image(1175, 700, 'cientista').setScale(1.1).setDepth(11);
                    this.slide.visivel(true); 
                    this.mostrarCenario(false);
                    this.nasa.setInteractive();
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

        this.events.on('atualizarFonte', () => {
            if (this.modal && this.modal.container && this.modal.container.scene && this.modal.container.visible) {
                this.mostrarInstrucao(); 
            }
            if (this.slide) {
                this.slide.atualizarTamanho(); 
            }
        });


    }

        mostrarInstrucao() {
    const instrucaoAtual = instrucaoGuiaAstronauta[0];
    const escala = config.fonteEscolhida || 1;

    if (instrucaoAtual.estiloTitulo) instrucaoAtual.estiloTitulo.fontSize = `${Math.round(60 * escala)}px`;
    if (instrucaoAtual.estiloDescricao) instrucaoAtual.estiloDescricao.fontSize = `${Math.round(40 * escala)}px`;

    this.modal.setPergunta({
        ...instrucaoAtual,
        acao: () => {
            this.modal.hide(); // hide() no lugar de destroy() evita erros futuros
            this.cientista.setInteractive();
        }
    });
        this.modal.show();
    }
    
        mostrarCenario(mostrar) {
            this.cena.setVisible(mostrar);
        }
}
