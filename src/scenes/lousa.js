import instrucaoLousa from '../mensagens/instrucao_lousa.js';
import Modal from '../components/modal.js';
import Slide from '../components/slide.js';

export default class Lousa extends Phaser.Scene {

    constructor() {
        super({ key: 'Lousa' });
    }

    preload() {
        this.load.image('pause', 'style/assets/botao_pause.svg');
        this.load.image('direita',   'style/assets/seta_direita.png');
        this.load.image('esquerda',  'style/assets/seta_esquerda.png');
        this.load.image('cientista', 'style/assets/cientista-frente.svg');
    }

    create() {
        const { width, height } = this.scale;

        this.pause = this.add.image(width * 0.95, height * 0.10, 'pause').setScale(0.1).setInteractive();

        this.pause.on('pointerdown', () => {
            this.scene.launch('Pause', { cenaAnterior: 'Lousa' });
            this.scene.sleep();
        });

        // Personagem posicionado à direita
        this.add.image(width * 0.94, height * 0.97, 'cientista').setScale(height / 650).setDepth(11);

        this.slide = new Slide(
            this,
            width * 0.031,      // x
            height * 0.083,     // y
            width * 0.922,      // largura
            height * 0.833,     // altura
            32,                 // curva
            [
                'O QUE FOI:\n\nO SURGIMENTO DO PRÓPRIO ESPAÇO-TEMPO A PARTIR DE UM PONTO MENOR QUE UM ÁTOMO.',
                'RESULTADO:\n\nO UNIVERSO ESFRIOU, PERMITINDO QUE A "SOPA" DE PARTÍCULAS FORMASSE OS PRIMEIROS GASES (HIDROGÊNIO E HÉLIO).', 

                'O QUE FOI:\n\nA GRAVIDADE ESPREMEU NUVENS DE GÁS DE HIDROGÊNIO ATÉ ELAS "ACENDEREM", SURGINDO AS PRIMEIRAS ESTRELAS.',
                'IMPORTÂNCIA:\n\nFUNCIONARAM COMO FÁBRICAS QUÍMICAS, CRIANDO ELEMENTOS COMO CARBONO E OXIGÊNIO (ESSENCIAIS PARA A VIDA).',

                'O QUE FOI:\n\nAGRUPAMENTOS MASSIVOS DE ESTRELAS QUE SE ATRAÍRAM.',
                'FORMAÇÃO:\n\nA VIA LÁCTEA SE FORMOU HÁ 13 BILHÕES DE ANOS, CRESCENDO AO "ENGOLIR" GALÁXIAS MENORES ATÉ VIRAR UMA ESPIRAL.',

                'O QUE FOI:\n\nHÁ 4,6 BILHÕES DE ANOS, UMA NUVEM DE POEIRA ESTELAR COLAPSOU.',
                'RESULTADO:\n\nO SOL NASCEU NO CENTRO, E OS RESTOS DE POEIRA AO REDOR COLIDIRAM PARA FORMAR OS PLANETAS, INCLUINDO A TERRA (INICIALMENTE UMA BOLA DE FOGO DERRETIDA).',

                'O QUE FOI:\n\nA TERRA ESFRIOU, CRIANDO OCEANOS E UMA ATMOSFERA PRIMITIVA.',
                'O SALTO:\n\nHÁ 3,8 BILHÕES DE ANOS, MOLÉCULAS SIMPLES SE TORNARAM AUTORREPLICANTES, GERANDO AS PRIMEIRAS BACTÉRIAS.'
            ],
            ['Big Bang', 'Big Bang', 'As Primeiras Estrelas', 'As Primeiras Estrelas', 'Via Láctea e galáxias', 'Via Láctea e galáxias', 'Surgimento do Sistema Solar', 'Surgimento do Sistema Solar', 'Origem da Vida', 'Origem da Vida'],
            width * 0.10,       // xTexto
            height * 0.25,      // yTexto
            width * 0.75,       // yLimite (Wrap do texto)
            width * 0.5,        // xTitulo
            height * 0.18,      // yTitulo
            width * 0.75,       // xPlay (Direita)
            height * 0.81,      // yPlay (Y Direita)
            width * 0.18,       // xBotao (Esquerda)
            height * 0.795,      // yBotao (Y Esquerda - Alinhado)
            "Cena_linha_tempo"  // novaCena
        );

        this.modal = new Modal(this, width / 2, height / 2, 2, 2);
        this.instrucaoLousa = instrucaoLousa;
        this.indicePergunta = 0;
        this.mostrarInstrucao();
    }

    mostrarInstrucao() {
        const atual = this.instrucaoLousa[this.indicePergunta];
        atual.acao = () => {
            this.modal.container.destroy(); // Ajustado para destruir o container do modal
            this.slide.visivel(true);
        };

        this.modal.setPergunta(atual);
        this.modal.show_slow ? this.modal.show_slow() : this.modal.show();
    }
}
