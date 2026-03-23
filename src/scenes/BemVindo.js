// importa os dados da mensagem de boas-vindas
import instrucaoBemVindo from '../mensagens/instrucao_bem_vindo.js';
// importa a classe modal 
import Modal from '../components/modal.js';

// cena de boas-vindas 
export default class BemVindo extends Phaser.Scene
{
    // construtor da cena
    constructor()
    {
        super("BemVindo"); // define o nome da cena
    }

    // método executado quando a cena é criada
    create()
    {
        // armazena o array da mensagem de boas-vindas
        this.instrucaoBemVindo  = instrucaoBemVindo ;
        // indice da instrução
        this.indicePergunta = 0;

        // cria o modal com largura e altura definidas
        this.modal = new Modal(this, 600, 400, 2, 2);

        // exibe a instrução inicial
        this.mostrarInstrucao();
    }

    // método de exibição da mensagem no modal
    mostrarInstrucao() {
        const atual = this.instrucaoBemVindo [this.indicePergunta];
        
        // ação de mudar de cena para "Sistema_Solar"
        atual.acao = () => {
            console.log("Indo para o Tutorial...");
            this.scene.start("GuiaAstronauta"); 
        };

        this.modal.setPergunta(atual);

        // modal visível na tela
        this.modal.show();
    }
}