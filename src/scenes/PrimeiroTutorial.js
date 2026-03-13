import instrucaoTutorial from '../mensagens/instrucao_tutorial.js';
import Modal from '../components/modal.js';

export default class PrimeiroTutorial extends Phaser.Scene {

    constructor() {
        super("PrimeiroTutorial");
    }

    create() {
        this.instrucaoTutorial  = instrucaoTutorial;
        this.indicePergunta     = 0;

        // modal que exibe a instrução antes de iniciar o tutorial
        this.modalInstrucao = new Modal(this, 650, 400, 2, 2);

        this.mostrarInstrucao();
    }

    mostrarInstrucao() {
        const instrucaoAtual = this.instrucaoTutorial[this.indicePergunta];

        // ao confirmar, avança para a cena do tutorial
        instrucaoAtual.acao = () => {
            this.scene.start("Tutorial");
        };

        this.modalInstrucao.setPergunta(instrucaoAtual);
        this.modalInstrucao.show();
    }
}