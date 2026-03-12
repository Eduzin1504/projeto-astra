import Modal from '../components/modal.js';
import instrucaoModalSistema from '../mensagens/instrucao_sistema_solar_modal.js';

export default class SistemaSolarModal extends Phaser.Scene
{
    constructor()
    {
        super("SistemaSolarModal");
    }

    preload(){
        this.load.image('sistema_solar', './style/assets/Sistema_Solar.svg');
    }
    create()
    {
        this.sistema = this.add.image(370, 370, 'sistema_solar').setScale(0.65);

        this.instrucaoModalSistema  = instrucaoModalSistema ;
        this.indicePergunta = 0;

        this.modal = new Modal(this, 450, 500, 1000, 2);

        this.mostrarInstrucao();
    }

    mostrarInstrucao() {
        const atual = this.instrucaoModalSistema[this.indicePergunta];
        
        atual.acao = () => {
            this.scene.start("Cena_Perguntas_Ua"); 
        };

        this.modal.setPergunta(atual);

        this.modal.show();
    }
}