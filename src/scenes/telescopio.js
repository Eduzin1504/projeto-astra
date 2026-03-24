//importação da classe de instrução telescopio no mensagens, da classe modal e da classe slide.
import config from '../global/config.js';
import instrucaoTelescopio1  from '../mensagens/instrucao_telescopio1.js';
import Modal from '../components/modal.js';
import Slide from '../components/slide.js';
export default class Telescopio extends Phaser.Scene {
    constructor() {
        super({ key: 'Telescopio' });
    }
    
    
    preload() {
        //carregamento dos personagens, elementos e cenário.
        this.load.image('observatorio', 'style/assets/observatorio.png');
        this.load.image('telescopio', 'style/assets/telescopio.svg');
        this.load.image('astronauta-telescopio', 'style/assets/Astronauta_de_Costas.svg');
        this.load.image('cientista-telescopio', 'style/assets/cientista-costas.svg');
        this.load.image('direita', 'style/assets/seta_direita.png');
        this.load.image('esquerda', 'style/assets/seta_esquerda.png');
        this.load.image('cientista', 'style/assets/cientista-frente.svg');
        this.load.image('pause', 'style/assets/botao_pause.svg');
    }

    create() {
        //adição dos elementos, com as posições específicas, escala e ordem de aparecer na tela e interatividade.
        this.fundo = this.add.image(640, 372, 'observatorio').setDisplaySize(1280, 695).setDepth(-1).setVisible(true);
        this.telescopio = this.add.image(600, 360, 'telescopio').setScale(1.1).setVisible(true);
        this.astronauta = this.add.image(200, 600, 'astronauta-telescopio').setScale(0.3).setVisible(true);
        this.cientista = this.add.image(350, 620, 'cientista-telescopio').setScale(0.3).setFlipX(true).setInteractive().setVisible(true);
        this.pause = this.add.image(1150, 120, 'pause').setScale(0.1).setInteractive().setDepth(10);

        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //ele começa a tela de configuração e guarda o valor da cena anterior
            this.scene.launch('Pause', { cenaAnterior: 'Telescopio' });
            //a tela anterior é "guardada"
            this.scene.sleep();
        });

        //adicionando todos os elementos da tela telescópio a um container, para colocar na função mostrarTelescopio para fazer setVisible de uma só vez. 
        this.cenaTelescopio = this.add.container(0, 0, [this.fundo, this.telescopio, this.astronauta, this.cientista]);

        //adição do modal.
        this.modal = new Modal(this, 650, 400, 2, 2);
        //indice para o moval
        this.indicePergunta = 0;
        //variavel é igual a mensagem importada
        this.instrucaoTelescopio1 = instrucaoTelescopio1;
        //função para mostrar o modal.
        this.mostrarInstrucao();
 
        //adicionando o slide com todos os elementos.
        this.slide = new Slide(this, 40, 60, 1180, 600, 32,
            [
                '\nPOR QUE PRECISÁVAMOS SAIR DA TERRA?\n\n\n- A ATMOSFERA DISTORCE A LUZ DAS ESTRELAS, DIFICULTANDO AS OBSERVAÇÕES.',
                '\n\n\n- EM 1990, NASA E ESA LANÇARAM O HUBBLE A 600 KM DE ALTITUDE.',
                '\n\n\n- PESA 11 TONELADAS, TEM ESPELHO DE 2,40 M E ORBITA A TERRA A CADA 95 MINUTOS.', 


                '\n\n\n- O ESPELHO FOI FABRICADO COM ERRO E AS IMAGENS SAÍAM BORRADAS.',
                '\n\n\n- EM 1993, ASTRONAUTAS FORAM AO ESPAÇO E CORRIGIRAM O PROBLEMA.',
                '\n\n\n- APÓS O REPARO, SUA PRECISÃO SE TORNOU HISTÓRICA: ENXERGA UMA BOLA DE FUTEBOL A 51 KM.',

                '\n\n\n- REVELOU O NASCIMENTO E A MORTE DE ESTRELAS.',
                '\n\n\n- DETECTOU BURACOS NEGROS E FOTOGRAFOU MAIS DE 1.500 GALÁXIAS EM UMA ÚNICA IMAGEM.',
                '\n\n\n- HOJE PASSA O BASTÃO AO JAMES WEBB, MAS SEU LEGADO MUDOU PARA SEMPRE A FORMA COMO A HUMANIDADE SE ENXERGA NO UNIVERSO.',
            ],
            ['TELESCÓPIO ESPACIAL HUBBLE', 'TELESCÓPIO ESPACIAL HUBBLE', 'TELESCÓPIO ESPACIAL HUBBLE', 'UM COMEÇO DIFÍCIL, MAS SUPERADO', 'UM COMEÇO DIFÍCIL, MAS SUPERADO', 'UM COMEÇO DIFÍCIL, MAS SUPERADO', 'UMA REVOLUÇÃO PARA A CIÊNCIA', 'UMA REVOLUÇÃO PARA A CIÊNCIA', 'UMA REVOLUÇÃO PARA A CIÊNCIA'],
            140, 180, 800, 630, 180, 960, 620, 90, () => {this.slide.visivel(false); this.mostrarTelescopio(true); this.cientista2.setVisible(false)});


        //configuração da personagem ser clicada.
        this.cientista.on('pointerdown', () => {
            //se ela for clicada vai deixar invisivel a cena antiga e começa uma cena de explicação.
            this.slide.visivel(true);
            this.mostrarTelescopio(false);
            this.telescopio.setInteractive();
            this.cientista2 = this.add.image(1175, 700, 'cientista').setScale(1.1).setDepth(11);
        });

        //configuração do telescopio ser clicada.
        this.telescopio.on('pointerdown', () => {
            //se clicar no telescopio muda a cena
            this.scene.start('Cena_zoom')
        });

        this.events.on('atualizarFonte', () => {
            if (this.slide) {
                this.slide.atualizarTamanho();
            }
        });
    }

        mostrarInstrucao() {
            //declaração dos mensagens importados.
            const atual = this.instrucaoTelescopio1[this.indicePergunta];

            atual.estiloTitulo.fontSize = `${Math.round(90 * config.fonteEscolhida)}px`;
            atual.estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };
        
            //configuração do botão e para mostrar o modal.
            this.modal.setPergunta(atual);
            this.modal.show();
        }
            mostrarTelescopio(mostrar) {
            this.cenaTelescopio.setVisible(mostrar);
        }
}