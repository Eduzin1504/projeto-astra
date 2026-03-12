import instrucaoTelescopio1  from '../mensagens/instrucao_telescopio1.js';
import Modal from '../components/modal.js';
export default class Telescopio extends Phaser.Scene {
    constructor() {
        super({ key: 'Telescopio' });
    }
    
    
    preload() {
        this.load.image('observatorio', 'style/assets/observatorio.png');
        this.load.image('telescopio', 'style/assets/telescopio.svg');
        this.load.image('astronauta', 'style/assets/Astronauta_de_Costas.svg');
        this.load.image('cientista', 'style/assets/cientista-costas.svg');
        this.load.image('direita', 'style/assets/seta_direita.png');
        this.load.image('esquerda', 'style/assets/seta_esquerda.png');
    }

    create() {
        this.fundo = this.add.image(640, 372, 'observatorio').setDisplaySize(1280, 695).setDepth(-1).setVisible(true);
        this.telescopio = this.add.image(600, 360, 'telescopio').setScale(1.1).setVisible(true).setInteractive();
        this.astronauta = this.add.image(200, 600, 'astronauta').setScale(0.3).setVisible(true);
        this.cientista = this.add.image(350, 620, 'cientista').setScale(0.3).setFlip(true).setInteractive().setVisible(true);

        this.graphics = this.add.graphics();
        this.graphics.fillStyle(0xffffff, 1);
        this.graphics.fillRoundedRect(75, 50, 1150, 650, 32);

        this.modal = new Modal(this, 650, 400, 2, 2);        
        this.indicePergunta = 0;
        this.instrucaoTelescopio1 = instrucaoTelescopio1;
        this.mostrarInstrucao();
        
        this.indiceAtual = 0
        
        this.listaTextos = [
'O QUE FOI:\n\nO SURGIMENTO DO PRÓPRIO ESPAÇO-TEMPO A PARTIR DE UM PONTO MENOR QUE UM ÁTOMO.\n\n\nRESULTADO:\n\nO UNIVERSO ESFRIOU, PERMITINDO QUE A "SOPA" DE PARTÍCULAS FORMASSE OS PRIMEIROS GASES (HIDROGÊNIO E HÉLIO).', 

'O QUE FOI:\n\nA GRAVIDADE ESPREMEU NUVENS DE GÁS DE HIDROGÊNIO ATÉ ELAS "ACENDEREM", SURGINDO AS PRIMEIRAS ESTRELAS.\n\n\nIMPORTÂNCIA:\n\nFUNCIONARAM COMO FÁBRICAS QUÍMICAS, CRIANDO ELEMENTOS COMO CARBONO E OXIGÊNIO (ESSENCIAIS PARA A VIDA).',

'O QUE FOI:\n\nAGRUPAMENTOS MASSIVOS DE ESTRELAS QUE SE ATRAÍRAM.\n\n\nFORMAÇÃO:\n\nA VIA LÁCTEA SE FORMOU HÁ 13 BILHÕES DE ANOS, CRESCENDO AO "ENGOLIR" GALÁXIAS MENORES ATÉ VIRAR UMA ESPIRAL.',

'O QUE FOI:\n\nHÁ 4,6 BILHÕES DE ANOS, UMA NUVEM DE POEIRA ESTELAR COLAPSOU.\n\n\nRESULTADO:\n\nO SOL NASCEU NO CENTRO, E OS RESTOS DE POEIRA AO REDOR COLIDIRAM PARA FORMAR OS PLANETAS, INCLUINDO A TERRA (INICIALMENTE UMA BOLA DE FOGO DERRETIDA).',

'O QUE FOI:\n\nA TERRA ESFRIOU, CRIANDO OCEANOS E UMA ATMOSFERA PRIMITIVA.\n\n\nO SALTO:\n\nHÁ 3,8 BILHÕES DE ANOS, MOLÉCULAS SIMPLES SE TORNARAM AUTORREPLICANTES, GERANDO AS PRIMEIRAS BACTÉRIAS.'
]
        this.listaTitulo = ['Big Bang', 'As Primeiras Estrelas', 'Via Láctea e galáxias', 'Surgimento do Sistema Solar', 'Origem da Vida']

        this.texto = this.add.text(240, 180, this.listaTextos[this.indiceAtual], {
        fontSize: '38px', 
        fill: '#000000',
        align: 'left',
        wordWrap: { width: 800 },
        });

        this.titulo = this.add.text(650, 110, this.listaTitulo[this.indiceAtual], {
        fontSize: '60px', 
        fill: '#000000'
        }).setOrigin(0.5);

        this.play = this.add.image(1150, 650, 'direita').setScale(0.12).setInteractive();
        this.botao = this.add.image(120, 650, 'esquerda').setScale(0.12).setInteractive();

        this.cientista.on('pointerdown', () => {
            this.graphics.setVisible(true);
            this.texto.setVisible(true);
            this.play.setVisible(true);
            this.botao.setVisible(true);
            this.botao.setVisible(true);
            this.titulo.setVisible(true);
            this.fundo.setVisible(false);
            this.telescopio.setVisible(false);
            this.astronauta.setVisible(false);
            this.cientista.setVisible(false);
            this.escreverTextoAnimado();
            
        });

        this.telescopio.on('pointerdown', () => {
            this.scene.start('SistemaSolarModal')
        });

        this.play.on('pointerdown', () => {
        if (this.indiceAtual < this.listaTextos.length -1) {
            this.indiceAtual++;
            this.texto.setText(this.listaTextos[this.indiceAtual]);
            this.titulo.setText(this.listaTitulo[this.indiceAtual]);
            this.botao.setVisible(true);
            this.escreverTextoAnimado();
        }
        else {
            this.graphics.setVisible(false);
            this.texto.setVisible(false);
            this.play.setVisible(false);
            this.botao.setVisible(false);
            this.botao.setVisible(false);
            this.titulo.setVisible(false);
            this.fundo.setVisible(true);
            this.telescopio.setVisible(true);
            this.astronauta.setVisible(true);
            this.cientista.setVisible(true);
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
        this.botao.setVisible(false);
        this.titulo.setVisible(false);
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
        mostrarInstrucao() {
        const atual = this.instrucaoTelescopio1[this.indicePergunta];
        
        this.modal.setPergunta(atual);
        this.modal.show();
    }
}