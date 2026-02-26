import ChuvaMeteoros from './ChuvaMeteoros.js';
import Modal from '../components/modal.js';

export default class Tutorial extends ChuvaMeteoros {
    constructor() {
        super("Tutorial");
    }

    create() {
        super.create(); 
        this.modal = new Modal(this, 800, 450);

        // Garante que o container do modal esteja acima de tudo
        if (this.modal.container) {
            this.modal.container.setDepth(100); 
        }
        
        this.comecarChuva(); // Isso agora garante jogoAtivo=true e nave.setDepth(10)

        // timer de 30 segundos para mudar de tela
        this.time.delayedCall(30000, () => {
            this.irParaProximaTela();
        });
    }

    irParaProximaTela() {
        console.log("Indo para a Terra.");
        this.scene.start("Chegada_terra"); 
    }

    aoColidir(nave, meteoro) {
        meteoro.destroy();
        this.pararChuva(); // Para a geração de meteoros
        
        this.modal.setPergunta({
            titulo: "Cuidado!",
            descricao: "Desvie dos meteoros para chegarmos à Terra!",
            alternativas: [], // Sem alternativas, apenas informativo
            textoBotao: "Entendi!",
            acao: () => {
                this.modal.hide();
                this.comecarChuva(); // Retoma o jogo
            }
        });
        this.modal.show();
    }
}