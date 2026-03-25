import modal from '../components/modal.js';

// Cena de encerramento da exploração em Marte.
// Exibe o cenário final com a nave e as bases, apresenta um modal de despedida
// e, ao confirmar, anima a nave decolando antes de redirecionar ao quiz final.
export default class InicioExploracaoRecursos extends Phaser.Scene {
    constructor() {
        super({ key: 'InicioExploracaoRecursos' });
    }

    // Carrega os assets visuais: fundo, nave (parada e com fogo), base marciana e base humana
    preload() {
        this.load.spritesheet('astronauta', 'style/assets/spritesheet_astronauta.png', {
        frameWidth: 200,
        frameHeight: 390,
        });
        this.load.image('nves', 'style/assets/nves.png');
        this.load.image('base', 'style/assets/base.png');
        this.load.image('fundoMarte', 'style/assets/fundo marte.png');
    }

    create() {
        const { width, height } = this.scale;

        // Monta o cenário: fundo, nave parada, nave com propulsor (oculta), bases, do foguete e humana.
        this.add.image(width * 0.50, height * 0.50, 'fundoMarte').setScale(720 / 1080).setDisplaySize(width * 1.08, height * 1.08);
        this.nave = this.add.image(width * 0.26, height * 0.40, 'nves').setScale(0.35);
        this.astronauta = this.add.sprite(width * 0.31, height * 0.69, 'astronauta').setScale(0.6);
        this.anims.create({
            key: 'andar',
            frames: this.anims.generateFrameNumbers('astronauta', { start: 0, end: 5 }),
            frameRate: 5,
            repeat: -1
        });
        this.astronauta.setFrame(2);
        //this.add.image(width * 0.26, height * 0.69, 'base').setScale(0.3);

        // Cria e exibe o modal de encerramento com mensagem e botão de confirmação
        this.modal = new modal(this, width * 0.47, height * 0.56, width * 0.70, height * 0.65);
        this.modal.container.setDepth(10);
        this.modal.setPergunta({
            titulo: '',
            descricao: 'EXPLORE A REGIÃO E ENCONTRE RECURSOS PARA AJUDAR OS HUMANOS A VIVER AQUI.',
            yDescricao: -(height * 0.14),
            yBotao: height * 0.09,
            textoBotao: 'ESTOU PRONTO (A)!',
            larguraBotao: width * 0.27,
            alturaBotao: height * 0.08,
            acao: () => {
                // Ao confirmar: oculta modal, troca nave parada pela nave com fogo
                // e anima a decolagem para cima antes de iniciar o quiz final
                this.modal.hide();
                this.astronauta.setFlipX(true);
                this.astronauta.play('andar');
                this.tweens.add({
                    targets: this.astronauta,
                    x: -(width * 0.08),          // move a nave para fora da tela (acima)
                    duration: 3000,
                    ease: 'Linear',
                    onComplete: () => {
                        this.scene.start('Quartacena');
                    }
                });
            }
        });
        this.modal.show();
    }
}
