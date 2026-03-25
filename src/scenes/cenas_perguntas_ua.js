import config from '../global/config.js';
import perguntas2 from '../mensagens/perguntaspt2.js';
import Modal from '../components/modal.js';
import sistemaVidas from '../components/SistemaVidas.js';

export default class Cena_Perguntas_Ua extends Phaser.Scene {

    constructor() {
        super("Cena_Perguntas_Ua");
    }
    preload() {
        this.load.image('pause', 'style/assets/botao_pause.svg');
    }
    create() {
        this.pause = this.add.image(1220, 650, 'pause').setScale(0.1).setInteractive();

        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //ele começa a tela de configuração e guarda o valor da cena anterior
            this.scene.launch('Pause', { cenaAnterior: 'Cena_Perguntas_Ua' });
            //a tela anterior é "guardada"
            this.scene.sleep();
        });

        this.listaPeguntas  = perguntas2;
        this.indicePergunta = 0;

        this.vidas = new sistemaVidas(this, 40, 40);

        // modal reutilizado para exibir todas as perguntas em sequência
        this.modalPergunta = new Modal(this, 900, 600, 2, 2);

        // aguarda o modal de aviso do SistemaVidas ser fechado antes de começar
        this.events.once('vidasPronto', () => this.mostrarPergunta());

        this.events.on('atualizarFonte', () => {
            this.mostrarPergunta();
        });
    }

    mostrarPergunta() {
        // encerra o ciclo ao esgotar todas as perguntas
        if (this.indicePergunta >= this.listaPeguntas.length) {
            this.irParaFinal();
            return;
        }

        const perguntaAtual = this.listaPeguntas[this.indicePergunta];

        // recalcula o fontSize com o valor atual do config
        const fontSizeDescricaoOriginal = parseInt(perguntaAtual.estiloDescricao.fontSize) || 45;
        perguntaAtual.estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
        perguntaAtual.estiloDescricao.fontSize = `${Math.round(fontSizeDescricaoOriginal * config.fonteEscolhida)}px`;
        perguntaAtual.estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

        this.modalPergunta.setPergunta({
            ...perguntaAtual,

            // valida a alternativa selecionada e exibe o feedback antes de avançar
            acaoCheck: () => {
                if (this.modalPergunta.alternativaSelecionada === null) return;

                this.modalPergunta.apresentarFeedback(perguntaAtual.correta);

                if (this.modalPergunta.alternativaSelecionada !== perguntaAtual.correta) {
                    this.vidas.perderVida();
                }

                this.time.delayedCall(2000, () => {
                    this.modalPergunta.hide();
                    this.indicePergunta++;
                    this.mostrarPergunta();
                });
            },

            // avança direto para a próxima pergunta sem feedback
            acao: () => {
                this.modalPergunta.hide();
                this.indicePergunta++;
                this.mostrarPergunta();
            }
        });

        this.modalPergunta.show();
    }

    irParaFinal() {
        this.scene.start("Terra_Marte");
    }
}