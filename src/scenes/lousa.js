//importação da classe de instrução lousa no mensagens, da classe modal e da classe slide.
import config from '../global/config.js';
import instrucaoLousa from '../mensagens/instrucao_lousa.js';
import Modal from '../components/modal.js';
import Slide from '../components/slide.js';

export default class Lousa extends Phaser.Scene {

    constructor() {
        super({ key: 'Lousa' });
    }

    preload() {
        //carregamento dos elementos e personagem.
        this.load.image('direita', 'style/assets/seta_direita.png');
        this.load.image('esquerda', 'style/assets/seta_esquerda.png');
        this.load.image('cientista', 'style/assets/cientista-frente.svg');
        this.load.image('pause', 'style/assets/botao_pause.svg');
    }

    create() {
        this.pause = this.add.image(1150, 120, 'pause').setScale(0.1).setInteractive().setDepth(20);

        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //ele começa a tela de configuração e guarda o valor da cena anterior
            this.scene.launch('Pause', { cenaAnterior: 'Lousa' });
            //a tela anterior é "guardada"
            this.scene.sleep();
        });

        //adição das imagens, nas posições específicas, escala e ordem de aparecer na tela.
        this.add.image(1175, 700, 'cientista').setScale(1.1).setDepth(11);

        //adicionando o slide com todos os elementos.
        this.slide = new Slide(

            this, 40, 60, 1180, 600, 32,
            [
                '\nO QUE FOI:\n\n\nO SURGIMENTO DO PRÓPRIO ESPAÇO-TEMPO A PARTIR DE UM PONTO MENOR QUE UM ÁTOMO.',
                '\nRESULTADO:\n\n\nO UNIVERSO ESFRIOU, PERMITINDO QUE A "SOPA" DE PARTÍCULAS FORMASSE OS PRIMEIROS GASES (HIDROGÊNIO E HÉLIO).', 


                '\nO QUE FOI:\n\n\nA GRAVIDADE ESPREMEU NUVENS DE GÁS DE HIDROGÊNIO ATÉ ELAS "ACENDEREM", SURGINDO AS PRIMEIRAS ESTRELAS.',
                '\nIMPORTÂNCIA:\n\n\nFUNCIONARAM COMO FÁBRICAS QUÍMICAS, CRIANDO ELEMENTOS COMO CARBONO E OXIGÊNIO (ESSENCIAIS PARA A VIDA).',

                '\nO QUE FOI:\n\n\nAGRUPAMENTOS MASSIVOS DE ESTRELAS QUE SE ATRAÍRAM.',
                '\nFORMAÇÃO:\n\n\nA VIA LÁCTEA SE FORMOU HÁ 13 BILHÕES DE ANOS, CRESCENDO AO "ENGOLIR" GALÁXIAS MENORES ATÉ VIRAR UMA ESPIRAL.',

                '\nO QUE FOI:\n\n\nHÁ 4,6 BILHÕES DE ANOS, UMA NUVEM DE POEIRA ESTELAR COLAPSOU.',
                '\nRESULTADO:\n\n\nO SOL NASCEU NO CENTRO, E OS RESTOS DE POEIRA AO REDOR COLIDIRAM PARA FORMAR OS PLANETAS, INCLUINDO A TERRA (INICIALMENTE UMA BOLA DE FOGO DERRETIDA).',

                '\nO QUE FOI:\n\n\nA TERRA ESFRIOU, CRIANDO OCEANOS E UMA ATMOSFERA PRIMITIVA.',
                '\nO SALTO:\n\n\nHÁ 3,8 BILHÕES DE ANOS, MOLÉCULAS SIMPLES SE TORNARAM AUTORREPLICANTES, GERANDO AS PRIMEIRAS BACTÉRIAS.'
            ],
            ['Big Bang', 'Big Bang', 'As Primeiras Estrelas', 'As Primeiras Estrelas', 'Via Láctea e galáxias', 'Via Láctea e galáxias', 'Surgimento do Sistema Solar', 'Surgimento do Sistema Solar', 'Origem da Vida', 'Origem da Vida'],
            140, 180, 800, 630, 180, 960, 620, 90, "Cena_linha_tempo");


        //adição do modal.
        this.modal = new Modal(this, 640, 360, 2, 2);

        //variavel é igual a mensagem importada
        this.instrucaoLousa = instrucaoLousa;
        
        //indice para o moval
        this.indicePergunta = 0;

        //função para mostrar o modal.
        this.mostrarInstrucao();

        this.events.on('atualizarFonte', () => {
            this.mostrarInstrucao();
            if (this.slide) {
                this.slide.atualizarTamanho();
            }
        });
    }
        //fuunção de mostrar a instrução.
        mostrarInstrucao() {
            //declaração dos mensagens importados.
    const atual = this.instrucaoLousa[this.indicePergunta];

        atual.estiloTitulo.fontSize = `${Math.round(90 * config.fonteEscolhida)}px`;
        atual.estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

    // quando o botão de continuar ser acionado ele vai:
    atual.acao = () => {
        //destrutir o modal.
        this.modal.destroy()
        //configurar o retangulo, texto, título, e botão apenas para avançar.
        this.slide.visivel(true);
    };

    //configuração do botão e para mostrar o modal.
    this.modal.setPergunta(atual);
    this.modal.show();
}
}
