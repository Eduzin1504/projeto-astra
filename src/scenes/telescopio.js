//importação da classe de instrução telescopio no mensagens e da classe modal.
import instrucaoTelescopio1  from '../mensagens/instrucao_telescopio1.js';
import Modal from '../components/modal.js';
export default class Telescopio extends Phaser.Scene {
    constructor() {
        super({ key: 'Telescopio' });
    }
    
    
    preload() {
        //carregamento dos personagens, elementos e cenário.
        this.load.image('observatorio', 'style/assets/observatorio.png');
        this.load.image('telescopio', 'style/assets/telescopio.svg');
        this.load.image('astronauta', 'style/assets/Astronauta_de_Costas.svg');
        this.load.image('cientista', 'style/assets/cientista-costa.svg');
        this.load.image('direita', 'style/assets/seta_direita.png');
        this.load.image('esquerda', 'style/assets/seta_esquerda.png');
    }

    create() {
        //adição dos elementos, com as posições específicas, escala e ordem de aparecer na tela e interatividade.
        this.fundo = this.add.image(640, 372, 'observatorio').setDisplaySize(1280, 695).setDepth(-1).setVisible(true);
        this.telescopio = this.add.image(600, 360, 'telescopio').setScale(1.1).setVisible(true);
        this.astronauta = this.add.image(200, 600, 'astronauta').setScale(0.3).setVisible(true);
        this.cientista = this.add.image(350, 620, 'cientista').setScale(0.3).setFlip(true).setInteractive().setVisible(true);

        //adição dos graficos para criar um retângulo.
        this.graphics = this.add.graphics();
        //cor e opacidade do retangulo.
        this.graphics.fillStyle(0xffffff, 1);
        //adição de posição x, posição y, tamanho x, tamanho y e curva nas bordas.
        this.graphics.fillRoundedRect(75, 50, 1150, 650, 32);

        //adição do modal.
        this.modal = new Modal(this, 650, 400, 2, 2);     
        //indice para o moval   
        this.indicePergunta = 0;
        //variavel é igual a mensagem importada
        this.instrucaoTelescopio1 = instrucaoTelescopio1;
        //função para mostrar o modal.
        this.mostrarInstrucao();
        
        //indíce que será usado para localizar qual texto será mostrado na lousa.
        this.indiceAtual = 0
        
        //Array de textos para ser implementado na lousa.
        this.listaTextos = [
'POR QUE PRECISÁVAMOS SAIR DA TERRA?\n\n\n- A ATMOSFERA DISTORCE A LUZ DAS ESTRELAS, DIFICULTANDO AS OBSERVAÇÕES.\n\n- EM 1990, NASA E ESA LANÇARAM O HUBBLE A 600 KM DE ALTITUDE.\n\n- PESA 11 TONELADAS, TEM ESPELHO DE 2,40 M E ORBITA A TERRA A CADA 95 MINUTOS.', 

'- O ESPELHO FOI FABRICADO COM ERRO E AS IMAGENS SAÍAM BORRADAS.\n\n- EM 1993, ASTRONAUTAS FORAM AO ESPAÇO E CORRIGIRAM O PROBLEMA.\n\n- APÓS O REPARO, SUA PRECISÃO SE TORNOU HISTÓRICA: ENXERGA UMA BOLA DE FUTEBOL A 51 KM.',

'- REVELOU O NASCIMENTO E A MORTE DE ESTRELAS.\n\n- DETECTOU BURACOS NEGROS E FOTOGRAFOU MAIS DE 1.500 GALÁXIAS EM UMA ÚNICA IMAGEM.\n\n- HOJE PASSA O BASTÃO AO JAMES WEBB, MAS SEU LEGADO MUDOU PARA SEMPRE A FORMA COMO A HUMANIDADE SE ENXERGA NO UNIVERSO.',
]

        //Array de títulos para ser implementado na lousa.
        this.listaTitulo = ['TELESCÓPIO ESPACIAL HUBBLE', 'UM COMEÇO DIFÍCIL, MAS SUPERADO…', 'UMA REVOLUÇÃO PARA A CIÊNCIA']

        //Configuração da lousa, com a posição e os arrays conectados para seguir a lógica de textos.
        this.texto = this.add.text(240, 180, this.listaTextos[this.indiceAtual], {
        //tamanho do texto.
        fontSize: '38px',
        //tamanho do texto.
        fill: '#000000',
        //alinhamento do texto.
        align: 'left',
        //linha invisível para não ser ultrapassada pelo texto.
        wordWrap: { width: 800 },
        fontFamily: 'APHONT',
        });

        //Configuração da lousa, com a posição e os arrays conectados para seguir a lógica de títulos.
        this.titulo = this.add.text(650, 110, this.listaTitulo[this.indiceAtual], {
        //tamanho do título
        fontSize: '60px',
        //cor do título
        fill: '#000000',
        fontFamily: 'APHONT',
        }).setOrigin(0.5);

        //criação dos botões para seguir e voltar. Sendo eles com posição, escala e interatividade.
        this.play = this.add.image(1150, 650, 'direita').setScale(0.12).setInteractive();
        this.botao = this.add.image(120, 650, 'esquerda').setScale(0.12).setInteractive();

        //configuração da personagem ser clicada.
        this.cientista.on('pointerdown', () => {
            //se ela for clicada vai deixar invisivel a cena antiga e começa uma cena de explicação.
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
            //animação do texto
            this.escreverTextoAnimado();
            
        });

        //configuração do telescopio ser clicada.
        this.telescopio.on('pointerdown', () => {
            //se clicar no telescopio muda a cena
            this.scene.start('Cena_zoom')
        });

        //configuração do botão de avançar para ele ser clicado.
        this.play.on('pointerdown', () => {
            //Se clicado, não sendo o último indice do Array de textos, o botão aumenta o indice atual e, assim, passa de 0 para 1, de 1 para
            //2 e assim respectivamente. Dessa forma, o Array de texto começa a mostrar o próximo item/texto, o que se aplica também para o título.
        if (this.indiceAtual < this.listaTextos.length -1) {
            this.indiceAtual++;
            //dizendo que o texto e título são Text
            this.texto.setText(this.listaTextos[this.indiceAtual]);
            this.titulo.setText(this.listaTitulo[this.indiceAtual]);
            //mostrar o botão para voltar.
            this.botao.setVisible(true);
            //animação de revelação do texto.
            this.escreverTextoAnimado();
        }

        // se ele for o ultimo indice ele vai voltar para a cena.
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
        //configuração do botão de voltar para ele ser clicado.
        this.botao.on('pointerdown', () => {
            //Se clicado, não sendo o último indice do Array de textos, o botão diminui o indice atual e, assim, passa de 2 para 1, de 1 para
            //0 e assim respectivamente. Dessa forma, o Array de texto começa a mostrar o item/texto anterior, o que se aplica também para o título.
        if (this.indiceAtual > 0) {
            //diminui o indice.
            this.indiceAtual--;
            //dizendo que o texto e título são Text.
            this.texto.setText(this.listaTextos[this.indiceAtual]);
            this.titulo.setText(this.listaTitulo[this.indiceAtual]);
            //animação de revelação do texto.
            this.escreverTextoAnimado();
        }

        //configuração de que o botão para voltar não seja mostrado no primeiro slide.
        if (this.indiceAtual === 0) {
            this.botao.setVisible(false);
        }
        });
        
        //todos os elementos invisíveis no começo.
        this.graphics.setVisible(false);
        this.texto.setVisible(false);
        this.play.setVisible(false);
        this.botao.setVisible(false);
        this.botao.setVisible(false);
        this.titulo.setVisible(false);
    }

    //animação de texto:
    escreverTextoAnimado() {

        if (this.eventoTexto) {
                this.eventoTexto.remove(false);
        }


        //variavel textoCompleto será o array de texto com o indice.
        let textoCompleto = this.listaTextos[this.indiceAtual];
        let i = 0;

        //o texto começa vazio
        this.texto.setText('');

        //é adicionado letra por letra no novo array de forma a criar uma animação de revelação.
        this.eventoTexto = this.time.addEvent({
        //tempo de execução
            delay: 25,
            //repretição desta lógica
            repeat: textoCompleto.length - 1,
            callback: () => {
            this.texto.text += textoCompleto[i];
            i++;
        }
    });
}
        //fuunção de mostrar a instrução.
        mostrarInstrucao() {
        //declaração dos mensagens importados.
        const atual = this.instrucaoTelescopio1[this.indicePergunta];
        
        //configuração do botão e para mostrar o modal.
        this.modal.setPergunta(atual);
        this.modal.show();
    }
}
