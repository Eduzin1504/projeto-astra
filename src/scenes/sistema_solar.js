// importa as classes de lógica Planeta e Terra
import config from '../global/config.js';

import { Planeta, Terra } from '../components/planeta.js';

import instrucaoSistema from '../mensagens/instrucao_sistema_solar.js'

import Modal from '../components/modal.js';


export default class Sistema_Solar extends Phaser.Scene {
    // construtor da cena
    constructor() {
        super({ key: 'Sistema_Solar' });
    }

    // carrega os assets da cena
    preload() {
        this.load.image('terra', 'style/assets/terra.png');
        this.load.image('venus', 'style/assets/venus.png');
        this.load.image('mercurio', 'style/assets/mercurio.png');
        this.load.image('sol', 'style/assets/sol.png');
        this.load.image('pause', 'style/assets/botao_pause.svg');
    }

    // Método onde os objetos são criados
    create() {
        this.pause = this.add.image(1220, 650, 'pause').setScale(0.1).setInteractive();

        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //ele começa a tela de configuração e guarda o valor da cena anterior
            this.scene.launch('Pause', { cenaAnterior: 'Sistema_Solar' });
            //a tela anterior é "guardada"
            this.scene.sleep();
        });

        this.instrucaoSistema = instrucaoSistema;
        
        // guarda a posição vertical central da câmera
        const centerY = this.cameras.main.centerY;

        // largura total da tela
        const w = this.cameras.main.width;
        
        // adiciona o Sol
        this.add.image(0, centerY, 'sol');

        // cria os planetas
        const xMercurio =  w * 0.35; const yMercurio = centerY -50;
        const mercurio = new Planeta(this,xMercurio, yMercurio,'mercurio'); // posição um pouco acima do centro
        const xVenus =  xMercurio + 300; const yVenus = yMercurio + 100;
        const venus = new Planeta(this, xVenus,yVenus,'venus'); // posição no centro vertical
        const xTerra =  xVenus + 300; const yTerra = yVenus + 100;
        const terra = new Terra(this, xTerra,yTerra, 'terra'); // abaixo do centro

        this.modal = new Modal(this, 530, 230, 1000, 130, 0xffffff, 20);
        this.mostrarInstrucao();

        this.events.on('atualizarFonte', () => {
            if (this.modal && this.modal.container && this.modal.container.scene && this.modal.container.visible) {
                this.mostrarInstrucao();
            }
        });
    }


    mostrarInstrucao() {
        const atual = this.instrucaoSistema [0];

        const escala = config.fonteEscolhida || 1;
        atual.estiloTitulo.fontSize = `${Math.round(55 * escala)}px`;
        atual.estiloTitulo.wordWrap = { width: Math.round(900 * escala) };
        atual.estiloDescricao.fontSize = `${Math.round(38 * escala)}px`;
        atual.estiloDescricao.wordWrap = { width: Math.round(700 * escala) };

        this.modal.setPergunta(atual);
        
        if (this.modal.botaoAcaoGeral) {
            this.modal.botaoAcaoGeral.setVisible(false);
        }

        this.modal.show_slow();
    }

}
