import modal from '../components/modal.js';

// Cena de encerramento da exploração em Marte.
// Exibe o cenário final com a nave e as bases, apresenta um modal de despedida
// e, ao confirmar, anima a nave decolando antes de redirecionar ao quiz final.
export default class fimMarte extends Phaser.Scene {
    constructor() {
        super({ key: 'fimMarte' });
    }

    // Carrega os assets visuais: fundo, nave (parada e com fogo), base marciana e base humana
    preload() {
        this.load.image('nves', 'style/assets/nves.png');
        this.load.image('naveFogo', 'style/assets/nave.png');
        this.load.image('base', 'style/assets/base.png');
        this.load.image('fundoMarte', 'style/assets/fundo marte.png');
        this.load.image('baseHumana', 'style/assets/base humana.png');
    }

    create() {
        // Debug: exibe as coordenadas do clique no console
        this.input.on('pointerdown', (pointer) => {
            console.log('x:', pointer.x, 'y:', pointer.y);
        });

        // Monta o cenário: fundo, nave parada, nave com propulsor (oculta), bases, do foguete e humana.
        this.add.image(640, 360, 'fundoMarte').setScale(720 / 1080).setDisplaySize(1380, 780);
        this.nave = this.add.image(330, 290, 'nves').setScale(0.35);
        this.naveFogo = this.add.image(330, 310, 'naveFogo').setScale(0.46).setAngle(-38).setVisible(false);
        //this.add.image(330, 500, 'base').setScale(0.3);
        this.add.image(935, 285, 'baseHumana').setScale(0.5);

        // Cria e exibe o modal de encerramento com mensagem e botão de confirmação
        this.modal = new modal(this, 600, 200, 900, 565);
        this.modal.container.setDepth(10);
        this.modal.setPergunta({
            titulo: '',
            descricao: 'A EXPLORAÇÃO DE MARTE ACABA AQUI...\nAGORA TEMOS UM DESAFIO FINAL PARA VOCÊ!',
            yDescricao: -30,
            yBotao: 62,
            textoBotao: 'ESTOU PRONTO (A)!',
            larguraBotao: 340,
            alturaBotao: 55,
            acao: () => {
                // Ao confirmar: oculta modal, troca nave parada pela nave com fogo
                // e anima a decolagem para cima antes de iniciar o quiz final
                this.modal.hide();
                this.nave.setVisible(false);
                this.naveFogo.setVisible(true);
                this.tweens.add({
                    targets: this.naveFogo,
                    y: -230,           // move a nave para fora da tela (acima)
                    duration: 2000,
                    ease: 'Cubic.easeIn',
                    onComplete: () => {
                        this.scene.start('UltimoQuiz');
                    }
                });
            }
        });
        this.modal.show();
    }
}
