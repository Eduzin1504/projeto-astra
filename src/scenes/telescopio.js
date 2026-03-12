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
        this.telescopio = this.add.image(600, 360, 'telescopio').setScale(1.1).setVisible(true);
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
'POR QUE PRECISÁVAMOS SAIR DA TERRA?\n\n\n- A ATMOSFERA DISTORCE A LUZ DAS ESTRELAS, DIFICULTANDO AS OBSERVAÇÕES.\n\n- EM 1990, NASA E ESA LANÇARAM O HUBBLE A 600 KM DE ALTITUDE.\n\n- PESA 11 TONELADAS, TEM ESPELHO DE 2,40 M E ORBITA A TERRA A CADA 95 MINUTOS.', 

'UM COMEÇO DIFÍCIL, MAS SUPERADO…\n\n\n- O ESPELHO FOI FABRICADO COM ERRO E AS IMAGENS SAÍAM BORRADAS.\n\n- EM 1993, ASTRONAUTAS FORAM AO ESPAÇO E CORRIGIRAM O PROBLEMA.\n\n- APÓS O REPARO, SUA PRECISÃO SE TORNOU HISTÓRICA: ENXERGA UMA BOLA DE FUTEBOL A 51 KM.',

'UMA REVOLUÇÃO PARA A CIÊNCIA:\n\n\n- REVELOU O NASCIMENTO E A MORTE DE ESTRELAS.\n\n- DETECTOU BURACOS NEGROS E FOTOGRAFOU MAIS DE 1.500 GALÁXIAS EM UMA ÚNICA IMAGEM.\n\n- HOJE PASSA O BASTÃO AO JAMES WEBB, MAS SEU LEGADO MUDOU PARA SEMPRE A FORMA COMO A HUMANIDADE SE ENXERGA NO UNIVERSO.',
]
        this.listaTitulo = ['TELESCÓPIO ESPACIAL HUBBLE', 'UM COMEÇO DIFÍCIL, MAS SUPERADO…', 'UMA REVOLUÇÃO PARA A CIÊNCIA']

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
            this.telescopio.setVisible(true).setInteractive();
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