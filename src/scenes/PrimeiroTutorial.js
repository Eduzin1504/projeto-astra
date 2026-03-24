import config from '../global/config.js';
import instrucaoTutorial from '../mensagens/instrucao_tutorial.js';
import Modal from '../components/modal.js';

export default class PrimeiroTutorial extends Phaser.Scene {

    constructor() {
        super("PrimeiroTutorial");
    }
    preload() {
        this.load.image('pause', 'style/assets/botao_pause.svg');
    }
    create() {
        this.pause = this.add.image(1220, 650, 'pause').setScale(0.1).setInteractive();
        this.instrucaoTutorial  = instrucaoTutorial;
        this.indicePergunta     = 0;

        // modal que exibe a instrução antes de iniciar o tutorial
        this.modalInstrucao = new Modal(this, 650, 400, 2, 2);

        this.mostrarInstrucao();
        
        this.events.on('atualizarFonte', () => {
            this.mostrarInstrucao();
        });
    }

    mostrarInstrucao() {
        const instrucaoAtual = this.instrucaoTutorial[this.indicePergunta];

        instrucaoAtual.estiloTitulo.fontSize = `${Math.round(70 * config.fonteEscolhida)}px`;
        instrucaoAtual.estiloDescricao.fontSize = `${Math.round(45 * config.fonteEscolhida)}px`;
        instrucaoAtual.estiloTitulo.wordWrap = { width: Math.round(1000 * config.fonteEscolhida) };

        // ao confirmar, avança para a cena do tutorial
        instrucaoAtual.acao = () => {
            this.scene.start("Tutorial");
        };

        this.modalInstrucao.setPergunta(instrucaoAtual);
        this.modalInstrucao.show();
    }
}