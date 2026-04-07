import config from '../global/config.js';
import Carta from "../components/carta.js"; 
import Carta_Target from "../components/carta_target.js";
import Modal from "../components/modal.js";
import instrucaoLinha from "../mensagens/instrucao_cena_linha_tempo.js";

export default class Cena_linha_tempo extends Phaser.Scene {

    constructor() {
        super({ key: 'Cena_linha_tempo' });
        this.cartaSeguindo = null; // carta atualmente arrastada pelo mouse
    }

    preload() {
        // assets visuais das cartas e do fundo dos modais
        this.load.image('Via_lactea_Galaxias',         'assets/images/Via_lactea_Galaxias.svg');
        this.load.image('Surgimento_do_sistema_solar', 'assets/images/Surgimento_do_sistema_solar.svg');
        this.load.image('Origem_da_vida',              'assets/images/Origem_da_vida.svg');
        this.load.image('Primeiras_estrelas',          'assets/images/Primeiras_estrelas.svg');
        this.load.image('Cartao',                      'assets/images/Modal_respostas.svg');
        this.load.image('pause',                       'assets/images/botao_pause.svg');
    }

    create() {
        const { width, height } = this.scale;
        this.pause = this.add.image(width * 0.95, height * 0.10, 'pause').setScale(0.13).setInteractive();

        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //ele começa a tela de configuração e guarda o valor da cena anterior
            this.scene.launch('Pause', { cenaAnterior: 'Cena_linha_tempo' });
            //a tela anterior é "guardada"
            this.scene.sleep();
        });

        // imagens associadas a cada carta, na ordem cronológica correta
        const listaImagens = [
            'Primeiras_estrelas',
            'Via_lactea_Galaxias',
            'Surgimento_do_sistema_solar',
            'Origem_da_vida'
        ];

        this.listaAcertos   = [false, false, false, false]; // resultado de cada carta
        this.todasCorretas  = 1; // 1 = acertou tudo; vira 0 ao encontrar qualquer erro

        // cria os slots de destino onde as cartas devem ser encaixadas
        this.grupoTargets       = this.physics.add.group();
        this.listaCartasTarget  = [];

        for (let i = 0; i < 4; i++) {
            let cartaTargetAtual = new Carta_Target(this, this.grupoTargets, 'Cartao', width * 0.16 + i * (width * 0.23), height * 0.74, i);
            cartaTargetAtual.criar();
            this.listaCartasTarget.push(cartaTargetAtual);
        }

        // cria as cartas arrastáveis distribuídas em ordem embaralhada
        this.grupoCartas    = this.physics.add.group();
        this.listaCartas    = [];

        const posicaoEmbaralhada = [3, 2, 0, 1]; // posição visual inicial de cada carta

        for (let i = 0; i < 4; i++) {
            let posAtual    = posicaoEmbaralhada[i];
            let cartaAtual = new Carta(this, this.grupoCartas, listaImagens[i], width * 0.16 + posAtual * (width * 0.23), height * 0.40, i);
            cartaAtual.criar();
            this.listaCartas.push(cartaAtual);
        }

        // ao clicar: inicia o arraste se nenhuma carta estiver selecionada, ou solta a carta atual
        this.input.on('pointerdown', (pointer) => {
            if (this.cartaSeguindo) {
                this.soltarCarta(pointer);
                return;
            }

            const listaSprites    = this.listaCartas.map(c => c.sprite);
            const spriteClicado   = listaSprites.find(sprite =>
                sprite.getBounds().contains(pointer.x, pointer.y)
            );

            if (spriteClicado) {
                this.cartaSeguindo = this.listaCartas.find(c => c.sprite === spriteClicado);
            }
        });

        this.instrucaoLinha = instrucaoLinha;

        // modal de instrução exibido no início da cena
        this.modalInstrucao = new Modal(this, width * 0.78, height * 0.19, 2, 100);
        this.mostrarModalInstrucao();

        // modal de feedback exibido após a tentativa (depth 0 = sem overlay)
        this.modalFeedback = new Modal(this, width * 0.625, height * 0.56, 2, 275, 0xffffff, 32, 0);

        this.events.on('atualizarFonte', () => {
            if (this.modalInstrucao && this.modalInstrucao.container && this.modalInstrucao.container.scene && this.modalInstrucao.container.visible) {
                this.mostrarModalInstrucao();
            }
            if (this.modalFeedback && this.modalFeedback.container && this.modalFeedback.container.scene && this.modalFeedback.container.visible) {
                this.mostrarModalFeedback();
            }
        });
    }

    update() {
        // mantém a carta arrastada colada ao cursor enquanto estiver sendo movida
        if (this.cartaSeguindo) {
            this.cartaSeguindo.sprite.x = this.input.activePointer.x;
            this.cartaSeguindo.sprite.y = this.input.activePointer.y;
        }
    }

    soltarCarta(pointer) {
        const cartaArrastada    = this.cartaSeguindo;
        this.cartaSeguindo      = null;

        // verifica se a carta foi solta próxima o suficiente de algum target
        this.listaCartasTarget.forEach(targetAtual => {
            let distancia = Phaser.Math.Distance.Between(
                cartaArrastada.sprite.x, cartaArrastada.sprite.y,
                targetAtual.sprite.x,    targetAtual.sprite.y
            );

            if (distancia < 50) {
                if (cartaArrastada.index === targetAtual.index) {
                    this.acertou(cartaArrastada, targetAtual);
                } else {
                    this.errou(cartaArrastada, targetAtual);
                }
            }
        });
    }

    acertou(cartaArrastada, targetAtual) {
        this.listaAcertos[cartaArrastada.index] = true;
        console.log('Acertou! Carta:', cartaArrastada.index, '| Posição:', targetAtual.index);
    }

    errou(cartaArrastada, targetAtual) {
        this.listaAcertos[cartaArrastada.index] = false;
        console.log('Errou! Carta:', cartaArrastada.index, '| Posição:', targetAtual.index);
    }

    mostrarModalInstrucao() {
        const instrucaoAtual = this.instrucaoLinha[0];

        const escala = config.fonteEscolhida || 1;

        // recalcula o fontSize com o valor atual do config
        instrucaoAtual.estiloTitulo.fontSize = `${Math.round(55 * escala)}px`;
        instrucaoAtual.estiloTitulo.wordWrap = { width: Math.round(2000 * escala) };

        // ao confirmar: avalia todas as cartas e colore os targets com verde/vermelho
        instrucaoAtual.acao = () => {
            this.modalInstrucao.hide();

            for (let i = 0; i < 4; i++) {
                if (this.listaAcertos[i]) {
                    this.listaCartasTarget[i].sprite.setTint(0x00ff00); // verde = posição correta
                } else {
                    this.listaCartasTarget[i].sprite.setTint(0xff0000); // vermelho = posição errada
                    this.todasCorretas = 0;
                }
            }

            this.mostrarModalFeedback();
        };

        this.modalInstrucao.setPergunta(instrucaoAtual);
        this.modalInstrucao.show();
    }

    mostrarModalFeedback() {
        // índice 2 = mensagem de acerto total; índice 1 = mensagem de erro
        const feedbackAtual = this.instrucaoLinha[this.todasCorretas + 1];

        const escala = config.fonteEscolhida || 1;

        feedbackAtual.estiloTitulo.fontSize = `${Math.round(60 * escala)}px`;
        feedbackAtual.estiloTitulo.wordWrap = { width: Math.round(1200 * escala) };

        feedbackAtual.acao = () => {
            this.modalFeedback.hide();

            this.time.delayedCall(300, () => {
                if (this.todasCorretas) {
                    this.scene.start("Telescopio"); // avança para a próxima cena
                } else {
                    this.scene.restart(); // reinicia para nova tentativa
                }
            });
        };

        this.modalFeedback.setPergunta(feedbackAtual);
        this.modalFeedback.show_slow(); // animação suave para o feedback
    }
}