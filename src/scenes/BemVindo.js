import instrucao_bem_vindo from '../mensagens/instrucao_bem_vindo.js';
import Modal from '../components/modal.js';

export default class BemVindo extends Phaser.Scene
{
    constructor()
    {
        super("BemVindo");
    }

    create()
    {
        this.instrucao_bem_vindo = instrucao_bem_vindo;
        this.indicePergunta = 0;

        this.modal = new Modal(this, 550, 400);
        this.mostrarInstrucao();
    }

    mostrarInstrucao() {
        const atual = this.instrucao_bem_vindo[this.indicePergunta];
        
        // ação de mudar de cena 
        atual.acao = () => {
            console.log("Indo para o Tutorial...");
            this.scene.start("Sistema_Solar"); 
        };

        this.modal.setPergunta(atual);
        this.modal.show();
    }
}