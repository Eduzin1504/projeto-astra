import ChuvaMeteoros from '../scenes/ChuvaMeteoros.js';
import perguntas from '../mensagens/perguntas.js';
import { iniciarCicloPerguntas } from '../mensagens/ciclo_de_perguntas.js';
import Modal from '../components/modal.js';

export default class Terra_Marte extends ChuvaMeteoros {
    constructor() {
        super("Terra_Marte");
    }

    create() {
        // 1. Inicia a base (nave e grupo de meteoros)
        super.create(); 
        
        this.perguntas = perguntas;
        this.indicePergunta = 0;

        // 2. Instancia o Modal
        this.modal = new Modal(this, 800, 450);

        // 3. GARANTE QUE O MODAL ESTEJA NO TOPO
        // Se o seu componente Modal usa um Container:
        if (this.modal.container) {
            this.modal.container.setDepth(100);
        } else {
            this.modal.setDepth(100);
        }

        // 4. Inicia a chuva de meteoros antes das perguntas
        this.comecarChuva();
    }

    aoColidir(nave, meteoro) {
        // 1. Destrói o meteoro imediatamente para evitar múltiplas colisões
        meteoro.destroy(); 

        // 2. Se o jogo está ativo e ainda temos perguntas na lista
        if (this.jogoAtivo && this.indicePergunta < this.perguntas.length) {
            this.mostrarPergunta();
        } 
        // 3. Se não houver mais perguntas, o jogador segue viagem ou muda de cena
        else if (this.indicePergunta >= this.perguntas.length) {
            this.irParaFinal();
        }
    }

    mostrarPergunta() {
        const atual = this.perguntas[this.indicePergunta];
        
        // Pausa a chuva para não morrer enquanto responde
        this.pararChuva();

        this.modal.setPergunta({
            ...atual,
            textoBotao: "Confirmar",
            fecharAoClicar: false, 
            acao: () => {
                if (this.modal.alternativaSelecionada === null) return;

                if (this.modal.botaoConfirmar) {
                    this.modal.botaoConfirmar.setVisible(false);
                }

                this.modal.apresentarFeedback(atual.correta);
                
                if (this.modal.travarAlternativas) this.modal.travarAlternativas(); 

                this.time.delayedCall(2000, () => {
                    this.modal.hide();
                    this.indicePergunta++; // Prepara a próxima pergunta para a PRÓXIMA colisão
                    
                    // Volta a navegar pelo universo!
                    this.comecarChuva();
                });
            }
        });

        this.modal.show();
    }

    irParaFinal() {
        console.log("Todas as perguntas respondidas! Missão cumprida.");
        this.scene.start("FimDeJogo"); // Ou a chave da sua tela de vitória
    }
}