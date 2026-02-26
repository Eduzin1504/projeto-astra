import instrucao_tutorial from '../mensagens/instrucao_tutorial.js';
import Modal from '../components/modal.js';

export default class PrimeiroTutorial extends Phaser.Scene
{
    constructor()
    {
        super("PrimeiroTutorial");
    }

    create()
    {
        this.instrucao_tutorial = instrucao_tutorial;
        this.indicePergunta = 0;

        this.modal = new Modal(this, 650, 400);

        this.mostrarInstrucao();
    }

    mostrarInstrucao() {
        const atual = this.instrucao_tutorial[this.indicePergunta];
        
        // ação de mudar de cena 
        atual.acao = () => {
            console.log("Indo para o Tutorial...");
            this.scene.start("Tutorial"); 
        };

        this.modal.setPergunta(atual);
        this.modal.show();
    }
}