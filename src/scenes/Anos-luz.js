import instrucaoLousa from '../mensagens/instrucao_lousa.js';
import modal from '../components/modal.js';

export default class AnosLuz extends Phaser.Scene {
    constructor() {
        super({ key: 'AnosLuz' });
    }

    graphics;
    texto;
    titulo;
    play;
    botao;
    listaTextos;
    resultado;

    preload() {
        this.load.image('direita', 'style/assets/seta_direita.png');
        this.load.image('esquerda', 'style/assets/seta_esquerda.png');
        this.load.image('cientista', 'style/assets/cientista-frente.svg')
    }

    create() {
        this.cientista = this.add.image(1200, 700, 'cientista').setScale(1.1).setDepth(11);
        this.instrucaoLousa = instrucaoLousa;
        this.indicePergunta = 0;
        this.modal = new modal(this, 640, 360, 2, 2);
        this.mostrarInstrucao();

        this.graphics = this.add.graphics();
        this.graphics.fillStyle(0xffffff, 1);
        this.graphics.fillRoundedRect(40, 40, 980, 640, 32);

        this.indiceAtual = 0;

        this.listaTextos = [
            '- É A DISTÂNCIA MÉDIA ENTRE A TERRA E O SOL: CERCA DE 150 MILHÕES DE KM\n\n- USADA PARA TORNAR OS CÁLCULOS DENTRO DO SISTEMA SOLAR MAIS PRÁTICOS\n\n- APLICADA PARA MEDIR ÓRBITAS DE PLANETAS, ASTEROIDES E COMETAS.',
            '- DE UA PARA QUILÔMETROS: DISTÂNCIA (KM) = UA X 149.597.870\n\n- DE QUILÔMETROS PARA UA: UA = DISTÂNCIA (KM) / 149.597.870\n\n- EXEMPLO: MARTE NÃO ESTÁ A 227 MILHÕES DE KM DO SOL — ESTÁ A APENAS 1,52 UA',
            '- É A DISTÂNCIA QUE A LUZ PERCORRE EM UM ANO NO VÁCUO\n\n- A LUZ VIAJA A 300.000 KM POR SEGUNDO\n\n- 1 ANO-LUZ = CERCA DE 9,46 TRILHÕES DE QUILÔMETROS\n\n- USADO PARA MEDIR DISTÂNCIAS ALÉM DO SISTEMA SOLAR, ENTRE ESTRELAS E GALÁXIAS',
            '- DISTÂNCIA = VELOCIDADE X TEMPO\n\n- 1 ANO-LUZ = 300.000 KM/S X (365 X 24 X 3600)\n\n- EXEMPLO: A ESTRELA PROXIMA CENTAURI, A MAIS PRÓXIMA DO SOL, ESTÁ A 4,24 ANOS-LUZ DA TERRA — ISSO SIGNIFICA QUE A LUZ QUE VEMOS DELA HOJE SAIU DE LÁ HÁ MAIS DE 4 ANOS'
        ];

        this.listaTitulo = ['O QUE É A UNIDADE ASTRONÔMICA (UA)?', 'APLICAÇÃO DA UNIDADE ASTRONÔMICA', 'O QUE É UM ANO-LUZ?', 'APLICAÇÃO DE ANO-LUZ'];

        this.texto = this.add.text(140, 180, this.listaTextos[this.indiceAtual], {
            fontSize: '38px',
            fill: '#000000',
            align: 'left',
            wordWrap: { width: 800 },
        });

        this.titulo = this.add.text(530, 110, this.listaTitulo[this.indiceAtual], {
            fontSize: '45px',
            fill: '#000000'
        }).setOrigin(0.5);

        this.play = this.add.image(960, 620, 'direita').setScale(0.12).setInteractive();
        this.botao = this.add.image(90, 620, 'esquerda').setScale(0.12).setInteractive();

        this.play.on('pointerdown', () => {
            if (this.indiceAtual < this.listaTextos.length - 1) {
                this.indiceAtual++;
                this.texto.setText(this.listaTextos[this.indiceAtual]);
                this.titulo.setText(this.listaTitulo[this.indiceAtual]);
                this.botao.setVisible(true);
                this.escreverTextoAnimado();
            } else {
                this.scene.start("SistemaSolarModal");
            }
        });

        this.botao.on('pointerdown', () => {
            if (this.indiceAtual > 0) {
                this.indiceAtual--;
                this.texto.setText(this.listaTextos[this.indiceAtual]);
                this.titulo.setText(this.listaTitulo[this.indiceAtual]);
                this.escreverTextoAnimado();
            }
            if (this.indiceAtual === 0) {
                this.botao.setVisible(false);
            }
        });

        this.graphics.setVisible(false);
        this.texto.setVisible(false);
        this.play.setVisible(false);
        this.botao.setVisible(false);
        this.titulo.setVisible(false);
    }

    mostrarInstrucao() {
        const atual = this.instrucaoLousa[this.indicePergunta];
        atual.acao = () => {
            console.log("Indo para o Tutorial...");
            this.modal.destroy();
            this.graphics.setVisible(true);
            this.texto.setVisible(true);
            this.play.setVisible(true);
            this.titulo.setVisible(true);
            this.escreverTextoAnimado();
        };
        this.modal.setPergunta(atual);
        this.modal.show();
    }

    escreverTextoAnimado() {
        let textoCompleto = this.listaTextos[this.indiceAtual];
        let i = 0;
        this.texto.setText('');
        this.time.addEvent({
            delay: 25,
            repeat: textoCompleto.length - 1,
            callback: () => {
                this.texto.text += textoCompleto[i];
                i++;
            }
        });
    }
}
