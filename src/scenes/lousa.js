import instrucaoLousa  from '../mensagens/instrucao_lousa.js';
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

        this.modal = new Modal(this, 1300, 700);

        this.mostrarInstrucao();

        this.graphics = this.add.graphics();
        this.graphics.fillStyle(0xffffff, 1);
        this.graphics.fillRoundedRect(300, 80, 1100, 700, 32);

        this.indiceAtual = 0

        this.listaTextos = ['O que foi:\n\nO surgimento do próprio espaço-tempo a partir\nde um ponto menor que um átomo.\n\n\nResultado:\n\nO universo esfriou, permitindo que a "sopa"\nde partículas formasse os primeiros gases\n(Hidrogênio e Hélio).', 
            'O que foi:\n\nA gravidade espremeu nuvens de gás de\nhidrogênio até elas "acenderem", surgindo as\nprimeiras estrelas.\n\n\nImportância:\n\nFuncionaram como fábricas químicas, criando\nelementos como Carbono e Oxigênio (essenciais\npara a vida). ',
            'O que foi:\n\nAgrupamentos massivos de estrelas que se\natraíram.\n\n\nFormação:\n\nA Via Láctea se formou há 13 bilhões de anos,\ncrescendo ao "engolir" galáxias menores até\nvirar uma espiral.',
            'O que foi:\n\nHá 4,6 bilhões de anos, uma nuvem de poeira\nestelar colapsou.\n\n\nResultado:\n\nO Sol nasceu no centro, e os restos de poeira\nao redor colidiram para formar os planetas,\nincluindo a Terra (inicialmente uma bola de\nfogo derretida).',
            'O que foi:\n\nA Terra esfriou, criando oceanos e uma\natmosfera primitiva.\n\n\nO salto:\n\nHá 3,8 bilhões de anos, moléculas simples\nse tornaram autorreplicantes, gerando as\nprimeiras bactérias.']
        this.listaTitulo = ['Big Bang', 'As Primeiras Estrelas', 'Via Láctea e galáxias', 'Surgimento do Sistema Solar', 'Origem da Vida']

        this.texto = this.add.text(850, 450, this.listaTextos[this.indiceAtual], {
        fontSize: '38px', 
        fill: '#000000'
        });

        this.titulo = this.add.text(850, 190, this.listaTitulo[this.indiceAtual], {
        fontSize: '60px', 
        fill: '#000000'
        });

        this.texto.setOrigin(0.5);
        this.titulo.setOrigin(0.5);

        this.play = this.add.image(1300, 720, 'direita').setScale(0.15).setInteractive();
        this.botao = this.add.image(400, 720, 'esquerda').setScale(0.15).setInteractive();

        this.play.on('pointerdown', () => {
        if (this.indiceAtual < this.listaTextos.length -1) {
            this.indiceAtual++;
            this.texto.setText(this.listaTextos[this.indiceAtual]);
            this.titulo.setText(this.listaTitulo[this.indiceAtual]);
            this.botao.setVisible(true);
        }
        else{
            this.scene.start('Cena_linha_tempo')
        }
    
        });

        this.botao.on('pointerdown', () => {
        if (this.indiceAtual > 0) {
            this.indiceAtual--;
            this.texto.setText(this.listaTextos[this.indiceAtual]);
            this.titulo.setText(this.listaTitulo[this.indiceAtual]);
        }

        if (this.indiceAtual === 0) {
            this.botao.setVisible(false);
        }
        });
        

        this.graphics.setVisible(false);
        this.texto.setVisible(false);
        this.play.setVisible(false);
        this.botao.setVisible(false);
        this.botao.setVisible(false);
        this.titulo.setVisible(false)
    }

        mostrarInstrucao() {
        const atual = this.instrucaoLousa[this.indicePergunta];
        
        // ação de mudar de cena 
        atual.acao = () => {
            console.log("Indo para o Tutorial...");
            this.modal.destroy()
            this.graphics.setVisible(true);
            this.texto.setVisible(true);
            this.play.setVisible(true);
            this.titulo.setVisible(true);
        };

        this.modal.setPergunta(atual);
        this.modal.show();
}
}
