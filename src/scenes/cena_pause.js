import Modal from '../components/modal.js';
import instrucaoPause from '../mensagens/instrucao_pause.js';

export default class Pause extends Phaser.Scene {
    constructor() {
        super({ key: 'Pause' });
    }

    preload () {

    }

    create () {

        this.instrucaoPause = instrucaoPause;
        //indice para o moval
        this.indicePergunta = 0;

        this.modal = new Modal(this, 800, 600, 2, 2);
        this.mostrarInstrucao();
    }

    //fuunção de mostrar a instrução.
        mostrarInstrucao() {
            //declaração dos mensagens importados.
    const atual = this.instrucaoPause[this.indicePergunta];
    // quando o botão de continuar ser acionado ele vai:
    atual.acao = () => {
        //destrutir o modal.
        this.modal.destroy()
    };

    //configuração do botão e para mostrar o modal.
    this.modal.setPergunta(atual);
    this.modal.show();
}
}
