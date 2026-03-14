import Modal from '../components/modal.js';
import instrucaoModalSistema from '../mensagens/instrucao_sistema_solar_modal.js';

export default class SistemaSolarModal extends Phaser.Scene {

    constructor() {
        super("SistemaSolarModal");
    }

    preload() {
        this.load.image('sistema_solar', './style/assets/Sistema_Solar.svg');
    }

    create() {
        // imagem do sistema solar exibida como plano de fundo da cena
        this.imagemSistemaSolar = this.add.image(370, 370, 'sistema_solar').setScale(0.65);

        this.instrucaoModalSistema  = instrucaoModalSistema;
        this.indicePergunta         = 0;

        // modal posicionado à direita da imagem
        this.modalInstrucao = new Modal(this, 450, 500, 1000, 2);

        this.mostrarInstrucao();
    }

    mostrarInstrucao() {
        const instrucaoAtual = this.instrucaoModalSistema[this.indicePergunta];

        // ao confirmar, avança para a cena de perguntas
        instrucaoAtual.acao = () => {
            this.scene.start("Cena_Perguntas_Ua");
        };

        this.modalInstrucao.setPergunta(instrucaoAtual);
        this.modalInstrucao.show();
    }
}