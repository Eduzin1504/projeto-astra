// importa as classes de lógica Planeta e Terra
import { Planeta, Terra } from '../components/planeta.js';
import instrucaoSistema from '../mensagens/instrucao_sistema_solar.js';
import Modal from '../components/modal.js';

export default class Sistema_Solar extends Phaser.Scene {
    // construtor da cena
    constructor() {
        super({ key: 'Sistema_Solar' });
    }

    // carrega os assets da cena
    preload() {
        this.load.image('pause', 'style/assets/botao_pause.svg');
        this.load.image('terra',    'style/assets/terra.png');
        this.load.image('venus',    'style/assets/venus.png');
        this.load.image('mercurio', 'style/assets/mercurio.png');
        this.load.image('sol',      'style/assets/sol.png');
    }

    // Método onde os objetos são criados
    create() {
        const { width, height } = this.scale;
        const centerY = height / 2;

        // Botão Pause posicionado proporcionalmente
        // No modo Envelop, evite o 0.95 (pode ser cortado), use 0.90 para segurança
        this.pause = this.add.image(width * 0.92, height * 0.08, 'pause').setScale(0.1).setInteractive().setDepth(100);

        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //ele começa a tela de configuração e guarda o valor da cena anterior
            this.scene.launch('Pause', { cenaAnterior: 'Sistema_Solar' });
            //a tela anterior é "guardada"
            this.scene.sleep();
        });

        this.instrucaoSistema = instrucaoSistema;

        // adiciona o Sol na borda esquerda, centralizado verticalmente
        this.sol = this.add.image(0, centerY, 'sol').setOrigin(0, 0.5);
        
        // Define a escala baseada na altura da tela
        const escalaSol = height / 600;
        this.sol.setScale(escalaSol);

        // CORREÇÃO COM DISPLAYWIDTH:
        // Como o Envelop pode centralizar o canvas, o 0 absoluto pode variar.
        // O displayWidth garante que empurramos a transparência para fora.
        this.sol.setX(-(this.sol.displayWidth * 0.38));

        // cria os planetas com espaçamento proporcional à largura da tela
        const xMercurio = width * 0.35; 
        const yMercurio = height * 0.45;
        this.mercurio = new Planeta(this, xMercurio, yMercurio, 'mercurio'); // posição um pouco acima do centro

        const xVenus = width * 0.55; 
        const yVenus = height * 0.60;
        this.venus = new Planeta(this, xVenus, yVenus, 'venus'); // posição no centro vertical

        const xTerra = width * 0.80; 
        const yTerra = height * 0.75;
        this.terra = new Terra(this, xTerra, yTerra, 'terra'); // abaixo do centro

        // Ajuste do modal para modo Envelop (mais centralizado para não ser cortado)
        const modalLargura = width * 0.35;
        const modalAltura = height * 0.30;
        const modalX = width * 0.70;
        const modalY = height * 0.25;

        this.modal = new Modal(this, modalLargura, modalAltura, modalX, modalY, 0xffffff, 20);
        
        this.mostrarInstrucao();
    }

    mostrarInstrucao() {
        const atual = this.instrucaoSistema[0];
        this.modal.setPergunta(atual);

        if (this.modal.botaoAcaoGeral) {
            this.modal.botaoAcaoGeral.setVisible(false);
        }

        this.modal.show_slow();
    }
}