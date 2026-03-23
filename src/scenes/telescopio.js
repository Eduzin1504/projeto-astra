//importação da classe de instrução telescopio no mensagens e da classe modal.
import instrucaoTelescopio1 from '../mensagens/instrucao_telescopio1.js';
import Modal from '../components/modal.js';
import Slide from '../components/slide.js';
 
export default class Telescopio extends Phaser.Scene {
    constructor() {
        super({ key: 'Telescopio' });
    }
 
    preload() {
        //carregamento dos personagens, elementos e cenário.
        this.load.image('pause', 'style/assets/botao_pause.svg');
        this.load.image('observatorio',          'style/assets/observatorio.png');
        this.load.image('telescopio',            'style/assets/telescopio.svg');
        this.load.image('astronauta-telescopio', 'style/assets/Astronauta_de_Costas.svg');
        this.load.image('cientista-telescopio',  'style/assets/cientista-costas.svg');
        this.load.image('direita',               'style/assets/seta_direita.png');
        this.load.image('esquerda',              'style/assets/seta_esquerda.png');
        this.load.image('cientista',             'style/assets/cientista-frente.svg');
    }
 
    create() {
        const { width, height } = this.scale;
 
        this.pause = this.add.image(width * 0.95, height * 0.10, 'pause').setScale(0.1).setInteractive();
 
        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //ele começa a tela de configuração e guarda o valor da cena anterior
            this.scene.launch('Pause', { cenaAnterior: 'Telescopio' });
            //a tela anterior é "guardada"
            this.scene.sleep();
        });
 
        //adição dos elementos, com as posições específicas, escala e ordem de aparecer na tela e interatividade.
        this.fundo      = this.add.image(width / 2,       height * 0.52, 'observatorio').setDisplaySize(width, height * 0.97).setDepth(-1).setVisible(true);
        this.telescopio = this.add.image(width * 0.47,    height * 0.50, 'telescopio').setScale(1.1).setVisible(true);
        this.astronauta = this.add.image(width * 0.16,    height * 0.83, 'astronauta-telescopio').setScale(0.3).setVisible(true);
        this.cientista  = this.add.image(width * 0.27,    height * 0.86, 'cientista-telescopio').setScale(0.3).setFlipX(true).setInteractive().setVisible(true);
 
        //adicionando todos os elementos da tela telescópio a um container, para colocar na função mostrarTelescopio para fazer setVisible de uma só vez.
        this.cenaTelescopio = this.add.container(0, 0, [this.fundo, this.telescopio, this.astronauta, this.cientista]);
 
        //adição do modal.
        this.modal = new Modal(this, width / 2, height / 2, 2, 2);
        //indice para o modal
        this.indicePergunta = 0;
        //variavel é igual a mensagem importada
        this.instrucaoTelescopio1 = instrucaoTelescopio1;
        //função para mostrar o modal.
        this.mostrarInstrucao();
 
        //adicionando o slide com todos os elementos.
        this.slide = new Slide(
            this,
            width * 0.031,      // x
            height * 0.083,     // y
            width * 0.922,      // largura
            height * 0.833,     // altura
            32,                 // curva
            [
                '\nPOR QUE PRECISÁVAMOS SAIR DA TERRA?\n\n- A ATMOSFERA DISTORCE A LUZ DAS ESTRELAS, DIFICULTANDO AS OBSERVAÇÕES.',
                '\n\n- EM 1990, NASA E ESA LANÇARAM O HUBBLE A 600 KM DE ALTITUDE.',
                '\n\n- PESA 11 TONELADAS, TEM ESPELHO DE 2,40 M E ORBITA A TERRA A CADA 95 MINUTOS.', 

                '\n\n- O ESPELHO FOI FABRICADO COM ERRO E AS IMAGENS SAÍAM BORRADAS.',
                '\n\n- EM 1993, ASTRONAUTAS FORAM AO ESPAÇO E CORRIGIRAM O PROBLEMA.',
                '\n\n- APÓS O REPARO, SUA PRECISÃO SE TORNOU HISTÓRICA: ENXERGA UMA BOLA DE FUTEBOL A 51 KM.',

                '\n\n- REVELOU O NASCIMENTO E A MORTE DE ESTRELAS.',
                '\n\n- DETECTOU BURACOS NEGROS E FOTOGRAFOU MAIS DE 1.500 GALÁXIAS EM UMA ÚNICA IMAGEM.',
                '\n\n- HOJE PASSA O BASTÃO AO JAMES WEBB, MAS SEU LEGADO MUDOU PARA SEMPRE A FORMA COMO A HUMANIDADE SE ENXERGA NO UNIVERSO.',
            ],
            ['TELESCÓPIO ESPACIAL HUBBLE', 'TELESCÓPIO ESPACIAL HUBBLE', 'TELESCÓPIO ESPACIAL HUBBLE', 'UM COMEÇO DIFÍCIL, MAS SUPERADO', 'UM COMEÇO DIFÍCIL, MAS SUPERADO', 'UM COMEÇO DIFÍCIL, MAS SUPERADO', 'UMA REVOLUÇÃO PARA A CIÊNCIA', 'UMA REVOLUÇÃO PARA A CIÊNCIA', 'UMA REVOLUÇÃO PARA A CIÊNCIA'],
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
                this.mostrarTelescopio(true); 
                this.cientista2.setVisible(false); 
            } // Callback de encerramento
        );

        //configuração da personagem ser clicada.
        this.cientista.on('pointerdown', () => {
            //se ela for clicada vai deixar invisivel a cena antiga e começa uma cena de explicação.
            this.slide.visivel(true);
            this.mostrarTelescopio(false);
            this.telescopio.setInteractive();
            this.cientista2 = this.add.image(width * 0.94, height * 0.97, 'cientista').setScale(1.1).setDepth(11);
        });
 
        //configuração do telescopio ser clicado.
        this.telescopio.on('pointerdown', () => {
            //se clicar no telescopio muda a cena
            this.scene.start('Cena_zoom');
        });
    }
 
    mostrarInstrucao() {
        //declaração das mensagens importadas.
        const atual = this.instrucaoTelescopio1[this.indicePergunta];
        //configuração do botão e para mostrar o modal.
        this.modal.setPergunta(atual);
        this.modal.show();
    }
 
    mostrarTelescopio(mostrar) {
        this.cenaTelescopio.setVisible(mostrar);
    }
}