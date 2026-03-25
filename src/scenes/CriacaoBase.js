import instrucaoCriacaoBase from '../mensagens/instrucao_criacao_base.js';
import Modal from '../components/modal.js';
import Badge from "../components/Badge.js";
import modal_circulo from '../components/modal_circulo.js';
import desafios from '../mensagens/desafios_criacao_base.js';

export default class CriacaoBase extends Phaser.Scene {
    constructor() {
        super("CriacaoBase");
    }

    // carrega todas as imagens da cena
    preload() {
        this.load.image('pause', 'style/assets/botao_pause.svg');
        this.load.image('cenario','./style/assets/fundo_marte.svg');
        this.load.image('container', './style/assets/container.svg');
        this.load.image('carbono','./style/assets/caminho.png');
        this.load.image('poeira', './style/assets/venus.png');
        this.load.image('rocha','./style/assets/Pause.svg');
        this.load.image('gelo', './style/assets/Pause.svg');
        this.load.image('basalto', './style/assets/Pause.svg');
        this.load.image('energia', './style/assets/Pause.svg');
        this.load.image('cinza', './style/assets/Pause.svg');
    }

    create() {

        // sistema de pause
        this.pause = this.add.image(1220, 650, 'pause').setScale(0.1).setInteractive();

        this.pause.on('pointerdown', () => {
            this.scene.launch('Pause', { cenaAnterior: 'BemVindo' });
            this.scene.sleep();
        });

        // aplica a array instrução ao código
        this.instrucaoCriacaoBase = instrucaoCriacaoBase;
        // chama a array da mensagem da instrução
        this.indicePergunta = 0;

        // índice do desafio atual (0 a 3)
        this.indiceDesafio = 0;

        // modal de instrução 
        this.modal = new Modal(this, 800, 500, 2, 2);
        this.mostrarInstrucao();
    }

    mostrarInstrucao() {
        const atual = this.instrucaoCriacaoBase[this.indicePergunta];

        // quando clicar no botão, o modal ficará invisível
        atual.acao = () => {
            this.modal.visible = false;
            this.dinamica_clique(); // aparecerá a dinâmica de clique de elementos
        };

        // modal estará visível com a mensagem da instrução atualizada
        this.modal.setPergunta(atual);
        this.modal.show();
    }

    dinamica_clique() {

        // variáveis de tamanho de tela
        const { width, height } = this.scale;
        const centerX = width / 2;
        const centerY = height / 2;

        this.mundo = this.add.container(centerX, centerY);

        // aplica o container (prateleira) a cena
        this.containerImg = this.add.image(50, 360, 'container');
        this.containerImg.setScale(0.76);
        this.containerImg.setDepth(2);

        // adiciona a imagem do cenário
        const image = this.add.image(0, 0, 'cenario');
        this.mundo.add(image); // aplica o cenário ao mundo

        // lista com os badges (elementos coletáveis) já organizados no container
        this.listaBadges = [
            new Badge(this, 50, 50,  'carbono'),
            new Badge(this, 50, 160, 'poeira'),
            new Badge(this, 50, 270, 'rocha'),
            new Badge(this, 50, 370, 'gelo'),
            new Badge(this, 50, 450, 'basalto'),
            new Badge(this, 50, 550, 'energia'),
            new Badge(this, 50, 650, 'cinza'),
        ];

        // configuração dos badges
        this.listaBadges.forEach(badge => {
            badge.ativar(); // já aparecem ativados
            badge.imagemBadge.setScale(0.1); // escala dos elementos 
            badge.imagemBadge.setDepth(10); // estão nas primeiras camadas de visualização
            badge.imagemBadge.setInteractive(); // estão disponíveis para a interação com mouse

            // cada badge avisa a cena quando é clicado
            // textura = "nome da imagem"
            badge.imagemBadge.on('pointerdown', () => {
                const chave = badge.imagemBadge.texture.key; // armazena a chave direto da textura
                console.log('badge clicado:', chave);
                this.onBadgeClicado(chave);
            });
        });

        // modal de feedback - correto/errado
        this.modalFeedback = new Modal(this, 800, 500, 2, 2);

        // cria o modal de círculos e carrega o primeiro desafio
        this.modalCirculo = new modal_circulo(this, '');
        this.modalCirculo.create();
        this.carregarDesafio(this.indiceDesafio);
    }

    // Carrega o desafio pelo índice 

    carregarDesafio(indice) {
        const desafio = desafios[indice];

        // atualiza o título do modal de círculos
        this.modalCirculo.setTitulo(desafio.titulo);
        this.modalCirculo.resetar();
        this.modalCirculo.setVisible(true);
    }

    // Badge clicado no container 

    onBadgeClicado(chave) {
        // aceita clique se o modal de círculos estiver visível
        if (!this.modalCirculo.container?.visible) return;

        this.modalCirculo.receberBadge(chave);
    }

    // após clicar em enviar

    onEnviarDesafio(chave1, chave2) {
        const desafio = desafios[this.indiceDesafio];
        const respostas = [chave1, chave2];

        // verifica se as duas chaves estão na resposta correta 
        const acertou = desafio.respostaCorreta.every(r => respostas.includes(r));

        // modal de círculos invisível durante o feedback
        this.modalCirculo.setVisible(false);

        if (acertou) {
            this.mostrarFeedbackCorreto(desafio);
        } else {          
            this.mostrarFeedbackErrado(desafio);
        }
    }

    // Feedback correto

    // chama o modal de feedback com a mensagem referente ao index do desafio
    mostrarFeedbackCorreto(desafio) {
        this.modalFeedback.setPergunta({
            titulo: 'ESTÁ CORRETO! ✓',
            descricao: desafio.descricaoConsequencia,
            botao: 'Vamos continuar!',
            acao: () => {
                // quando fechar o modal é somado 1 ao index anterior para que apareça o próximo
                this.modalFeedback.visible = false;
                this.indiceDesafio++;

                if (this.indiceDesafio < desafios.length) {
                    // carrega o próximo desafio
                    this.carregarDesafio(this.indiceDesafio);
                } else {
                    // todos os desafios concluídos =  avança de cena
                    this.scene.start('ProximaCena');
                }
            }
        });

        this.modalFeedback.show();
    }

    // Feedback errado

    // chama o modal de feedback com a mensagem referente ao index do desafio
    mostrarFeedbackErrado(desafio) {
        this.modalFeedback.setPergunta({
            titulo: 'ESTÁ ERRADO! ✗',
            descricao: desafio.descricaoConsequencia,
            botao: 'Vamos refazer!',
            // o jogador terá que responder novamente ao desafio
            acao: () => {
                this.modalFeedback.visible = false;
                this.carregarDesafio(this.indiceDesafio);
            }
        });

        this.modalFeedback.show();
    }
}