import instrucaoLousa from '../mensagens/instrucao_lousa.js';
import Modal from '../components/modal.js';

export default class Lousa extends Phaser.Scene {

    constructor() {
        super({ key: 'Lousa' });
    }

    graphics;
    texto;
    titulo;
    play;
    botao;
    listaTextos;
    resultado;

    preload() {
        this.load.image('direita', 'style/assets/seta_direita.png');
        this.load.image('esquerda', 'style/assets/seta_esquerda.png');
    }

    create() {
        this.instrucaoLousa = instrucaoLousa;
        this.indicePergunta = 0;

        this.modal = new Modal(this, 640, 360, 2, 2);

        this.mostrarInstrucao();

        this.graphics = this.add.graphics();
        this.graphics.fillStyle(0xffffff, 1);
        this.graphics.fillRoundedRect(40, 40, 980, 640, 32);

        this.indiceAtual = 0;

        this.listaTextos = [
            'O QUE FOI:\n\nO SURGIMENTO DO PRÓPRIO ESPAÇO-TEMPO A PARTIR DE UM PONTO MENOR QUE UM ÁTOMO.\n\n\nRESULTADO:\n\nO UNIVERSO ESFRIOU, PERMITINDO QUE A "SOPA" DE PARTÍCULAS FORMASSE OS PRIMEIROS GASES (HIDROGÊNIO E HÉLIO).',
            'O QUE FOI:\n\nA GRAVIDADE ESPREMEU NUVENS DE GÁS DE HIDROGÊNIO ATÉ ELAS "ACENDEREM", SURGINDO AS PRIMEIRAS ESTRELAS.\n\n\nIMPORTÂNCIA:\n\nFUNCIONARAM COMO FÁBRICAS QUÍMICAS, CRIANDO ELEMENTOS COMO CARBONO E OXIGÊNIO (ESSENCIAIS PARA A VIDA).',
            'O QUE FOI:\n\nAGRUPAMENTOS MASSIVOS DE ESTRELAS QUE SE ATRAÍRAM.\n\n\nFORMAÇÃO:\n\nA VIA LÁCTEA SE FORMOU HÁ 13 BILHÕES DE ANOS, CRESCENDO AO "ENGOLIR" GALÁXIAS MENORES ATÉ VIRAR UMA ESPIRAL.',
            'O QUE FOI:\n\nHÁ 4,6 BILHÕES DE ANOS, UMA NUVEM DE POEIRA ESTELAR COLAPSOU.\n\n\nRESULTADO:\n\nO SOL NASCEU NO CENTRO, E OS RESTOS DE POEIRA AO REDOR COLIDIRAM PARA FORMAR OS PLANETAS, INCLUINDO A TERRA (INICIALMENTE UMA BOLA DE FOGO DERRETIDA).',
            'O QUE FOI:\n\nA TERRA ESFRIOU, CRIANDO OCEANOS E UMA ATMOSFERA PRIMITIVA.\n\n\nO SALTO:\n\nHÁ 3,8 BILHÕES DE ANOS, MOLÉCULAS SIMPLES SE TORNARAM AUTORREPLICANTES, GERANDO AS PRIMEIRAS BACTÉRIAS.'
        ];

        this.listaTitulo = ['Big Bang', 'As Primeiras Estrelas', 'Via Láctea e galáxias', 'Surgimento do Sistema Solar', 'Origem da Vida'];

        this.texto = this.add.text(140, 180, this.listaTextos[this.indiceAtual], {
            fontSize: '38px',
            fill: '#000000',
            align: 'left',
            wordWrap: { width: 800 },
        });

        this.titulo = this.add.text(530, 110, this.listaTitulo[this.indiceAtual], {
            fontSize: '60px',
            fill: '#000000'
        }).setOrigin(0.5);

        this.play = this.add.image(960, 620, 'direita').setScale(0.12).setInteractive();
        this.botao = this.add.image(90, 620, 'esquerda').setScale(0.12).setInteractive();

        this.play.on('pointerdown', () => {
            if (this.indiceAtual < this.listaTextos.length - 1) {
                this.indiceAtual++;
                this.texto.setText(this.listaTextos[this.indiceAtual]);
                this.titulo.setText(this.listaTitulo[this.indiceAtual]);
                this.botao.setVisible(true);
                this.escreverTextoAnimado();
            } else {
                this.scene.start("Cena_linha_tempo");
            }
        });

        this.botao.on('pointerdown', () => {
            if (this.indiceAtual > 0) {
                this.indiceAtual--;
                this.texto.setText(this.listaTextos[this.indiceAtual]);
                this.titulo.setText(this.listaTitulo[this.indiceAtual]);
                this.escreverTextoAnimado();
            }

            if (this.indiceAtual === 0) {
                this.botao.setVisible(false);
            }
        });

        this.graphics.setVisible(false);
        this.texto.setVisible(false);
        this.play.setVisible(false);
        this.botao.setVisible(false);
        this.titulo.setVisible(false);
    }

    mostrarInstrucao() {
        const atual = this.instrucaoLousa[this.indicePergunta];

        atual.acao = () => {
            console.log("Indo para o Tutorial...");
            this.modal.destroy();
            this.graphics.setVisible(true);
            this.texto.setVisible(true);
            this.play.setVisible(true);
            this.titulo.setVisible(true);
            this.escreverTextoAnimado();
        };

        this.modal.setPergunta(atual);
        this.modal.show();
    }

    escreverTextoAnimado() {
        let textoCompleto = this.listaTextos[this.indiceAtual];
        let i = 0;

        this.texto.setText('');

        this.time.addEvent({
            delay: 25,
            repeat: textoCompleto.length - 1,
            callback: () => {
                this.texto.text += textoCompleto[i];
                i++;
            }
        });
    }
}
