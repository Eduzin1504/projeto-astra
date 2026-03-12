import perguntas2 from '../mensagens/perguntaspt2.js';
import Modal from '../components/modal.js';

export default class Cena_Perguntas_Ua extends Phaser.Scene {
    constructor() {
        super("Cena_Perguntas_Ua");
    }

    create() {
        this.perguntas = perguntas2;
        this.indicePergunta = 0;
        this.modal = new Modal(this, 900, 600, 2, 2);

        this.mostrarPergunta();
    }

    mostrarPergunta() {
        if (this.indicePergunta >= this.perguntas.length) {
            this.irParaFinal();
            return;
        }

        const atual = this.perguntas[this.indicePergunta];

        this.modal.setPergunta({
            ...atual,
            acaoCheck: () => {
                if (this.modal.alternativaSelecionada === null) return;

                this.modal.apresentarFeedback(atual.correta);

                this.time.delayedCall(2000, () => {
                    this.modal.hide();
                    this.indicePergunta++;
                    this.mostrarPergunta();
                });
            },
            acao: () => {
                this.modal.hide();
                this.indicePergunta++;
                this.mostrarPergunta();
            }
        });

        this.modal.show();
    }

    irParaFinal() {
        this.scene.start("Terra_Marte");
    }
}