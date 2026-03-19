//importação da classe de instrução lousa no mensagens e da classe modal.
import instrucaoLousa from '../mensagens/instrucao_lousa.js';
import Modal from '../components/modal.js';

export default class Lousa extends Phaser.Scene {

    constructor() {
        super({ key: 'Lousa' });
    }

    //declaração de variáveis.
    graphics;
    texto;
    titulo;
    play;
    botao;
    listaTextos;
    resultado;

    preload() {
        //carregamento dos elementos e personagem.
        this.load.image('direita', 'style/assets/seta_direita.png');
        this.load.image('esquerda', 'style/assets/seta_esquerda.png');
        this.load.image('cientista', 'style/assets/cientista-frente.svg');
    }

    create() {
        //adição das imagens, nas posições específicas, escala e ordem de aparecer na tela.
       this.cientista = this.add.image(970, 610, 'cientista').setScale(0.85).setDepth(11);
       this.cientista.setCrop(0, 0, this.cientista.width, this.cientista.height * 0.58);
       this.cientista.scaleX *= 1.05;       
        //variavel é igual a mensagem importada
        this.instrucaoLousa = instrucaoLousa;
        //indice para o moval
        this.indicePergunta = 0;

        //adição do modal.
        this.modal = new Modal(this, 900, 620, 2, 2);
        //função para mostrar o modal.
        this.mostrarInstrucao();

        //adição dos graficos para criar um retângulo.
        this.graphics = this.add.graphics();
        //cor e opacidade do retangulo.
        this.graphics.fillStyle(0xffffff, 1);
        //adição de posição x, posição y, tamanho x, tamanho y e curva nas bordas.
        this.graphics.fillRoundedRect(40, 40, 980, 460, 32);
        //indíce que será usado para localizar qual texto será mostrado na lousa.
        this.indiceAtual = 0;

        //Array de textos para ser implementado na lousa.
        this.listaTextos = [
'O QUE FOI:\n\nO SURGIMENTO DO PRÓPRIO ESPAÇO-TEMPO A PARTIR DE UM PONTO MENOR QUE UM ÁTOMO.\n\n\nRESULTADO:\n\nO UNIVERSO ESFRIOU, PERMITINDO QUE A "SOPA" DE PARTÍCULAS FORMASSE OS PRIMEIROS GASES (HIDROGÊNIO E HÉLIO).', 

'O QUE FOI:\n\nA GRAVIDADE ESPREMEU NUVENS DE GÁS DE HIDROGÊNIO ATÉ ELAS "ACENDEREM", SURGINDO AS PRIMEIRAS ESTRELAS.\n\n\nIMPORTÂNCIA:\n\nFUNCIONARAM COMO FÁBRICAS QUÍMICAS, CRIANDO ELEMENTOS COMO CARBONO E OXIGÊNIO (ESSENCIAIS PARA A VIDA).',

'O QUE FOI:\n\nAGRUPAMENTOS MASSIVOS DE ESTRELAS QUE SE ATRAÍRAM.\n\n\nFORMAÇÃO:\n\nA VIA LÁCTEA SE FORMOU HÁ 13 BILHÕES DE ANOS, CRESCENDO AO "ENGOLIR" GALÁXIAS MENORES ATÉ VIRAR UMA ESPIRAL.',

'O QUE FOI:\n\nHÁ 4,6 BILHÕES DE ANOS, UMA NUVEM DE POEIRA ESTELAR COLAPSOU.\n\n\nRESULTADO:\n\nO SOL NASCEU NO CENTRO, E OS RESTOS DE POEIRA AO REDOR COLIDIRAM PARA FORMAR OS PLANETAS, INCLUINDO A TERRA (INICIALMENTE UMA BOLA DE FOGO DERRETIDA).',

'O QUE FOI:\n\nA TERRA ESFRIOU, CRIANDO OCEANOS E UMA ATMOSFERA PRIMITIVA.\n\n\nO SALTO:\n\nHÁ 3,8 BILHÕES DE ANOS, MOLÉCULAS SIMPLES SE TORNARAM AUTORREPLICANTES, GERANDO AS PRIMEIRAS BACTÉRIAS.'
]

        //Array de títulos para ser implementado na lousa.
        this.listaTitulo = ['Big Bang', 'As Primeiras Estrelas', 'Via Láctea e galáxias', 'Surgimento do Sistema Solar', 'Origem da Vida']

        //Configuração da lousa, com a posição e os arrays conectados para seguir a lógica de textos.
        this.texto = this.add.text(140, 180, this.listaTextos[this.indiceAtual], {
            //tamanho do texto.
            fontSize: '38px',
            //cor do texto.
            fill: '#000000',
            //alinhamento do texto.
            align: 'left',
            //linha invisível para não ser ultrapassada pelo texto.
            wordWrap: { width: 800 },
            fontFamily: 'APHONT',
        });

        //Configuração da lousa, com a posição e os arrays conectados para seguir a lógica de títulos.
        this.titulo = this.add.text(530, 110, this.listaTitulo[this.indiceAtual], {
        //tamanho do título
        fontSize: '60px',
        //cor do título
        fill: '#000000',
        fontFamily: 'APHONT',
        }).setOrigin(0.5);

        //criação dos botões para seguir e voltar. Sendo eles com posição, escala e interatividade.
        this.play = this.add.image(960, 620, 'direita').setScale(0.12).setInteractive();
        this.botao = this.add.image(90, 620, 'esquerda').setScale(0.12).setInteractive();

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
        // se ele for o ultimo indice ele vai para a próxima cena.
        else {
            this.scene.start("Cena_linha_tempo");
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
        //fuunção de mostrar a instrução.
        mostrarInstrucao() {
            //declaração dos mensagens importados.
    const atual = this.instrucaoLousa[this.indicePergunta];
    // quando o botão de continuar ser acionado ele vai:
    atual.acao = () => {
        //destrutir o modal.
        this.modal.destroy()
        //configurar o retangulo, texto, título, e botão apenas para avançar.
        this.graphics.setVisible(true);
        this.texto.setVisible(true);
        this.play.setVisible(true);
        this.titulo.setVisible(true);
        this.escreverTextoAnimado();
    };

    //configuração do botão e para mostrar o modal.
    this.modal.setPergunta(atual);
    this.modal.show();
}

//animação de texto:
escreverTextoAnimado() {
    //variavel textoCompleto será o array de texto com o indice.
    let textoCompleto = this.listaTextos[this.indiceAtual];
    let i = 0;
    
    if (this.eventoTexto) {
            this.eventoTexto.remove(false);
        }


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
}
