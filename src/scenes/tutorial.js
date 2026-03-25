import config from '../global/config.js';
import ChuvaMeteoros from './ChuvaMeteoros.js';
import Modal from '../components/modal.js';

export default class Tutorial extends ChuvaMeteoros {
    constructor() {
        super("Tutorial");
    }

    create() {
        super.create(); 
        this.modal = new Modal(this, 650, 400, 2, 2);

        // modal acima de todos os elementos
        if (this.modal.container) {
            this.modal.container.setDepth(100); 
        }
        
        // timer de 30 segundos para mudar de tela
        this.time.delayedCall(40000, () => {
            this.irParaProximaTela();
        });
    }

    irParaProximaTela() {
        console.log("Indo para a Terra.");
        this.scene.start("Chegada_terra"); 
    }

    aoColidir(nave, meteoro) {
        meteoro.destroy();
        this.pararChuva(); // geração de meteoros
        
        this.modal.setPergunta({
            titulo: "CUIDADO!",
            descricao: "DESVIE DOS METEOROS PARA CHEGARMOS À TERRA!",
            alternativas: [], // Sem alternativas, apenas instrução
            textoBotao: "ENTENDI!",
            acao: () => {
                this.modal.hide();
                this.comecarChuva(); // Retoma o jogo
            }
        });
        this.modal.show();
    }
}