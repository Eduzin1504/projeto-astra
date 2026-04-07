//Importa o tamanho da fonte a ser escolhida
import config from '../global/config.js';
// Importa o array de instruções exibidas na lousa (modal introdutório)
import instrucaoLousa from '../mensagens/instrucao_lousa.js';
// Importa o componente de modal reutilizável
import Modal from '../components/modal.js';
// Importa o componente de slide reutilizável
import Slide from '../components/slide.js';
 
/**
 * Cena AnosLuz — apresenta conteúdo educativo sobre
 * Unidade Astronômica (UA) e Ano-Luz em formato de slides.
 */
export default class AnosLuz extends Phaser.Scene {
    constructor() {
        super({ key: 'AnosLuz' });
    }
 
    preload() {
        this.load.image('direita',   'assets/images/seta_direita.png');
        this.load.image('esquerda',  'assets/images/seta_esquerda.png');
        this.load.image('cientista', 'assets/images/cientista-frente.svg');
        this.load.image('pause',     'assets/images/botao_pause.svg');
        this.load.audio('audioUa',   'assets/sounds/Audio_Ua.mp3');
    }
 
    create() {
        const { width, height } = this.scale;

        this.add.image(width * 0.918, height * 0.972, 'cientista').setScale(0.8).setDepth(11);
        this.pause = this.add.image(width * 0.90, height * 0.166, 'pause').setScale(0.13).setInteractive().setDepth(20);

        this.pause.on('pointerdown', () => {
            this.sound.pauseAll()
            this.scene.launch('Pause', { cenaAnterior: 'AnosLuz' });
            this.scene.sleep();
        });

        const textoSlide = 'O QUE É A UNIDADE ASTRONÔMICA (UA)?\n\nÉ A DISTÂNCIA MÉDIA ENTRE A TERRA E O SOL: CERCA DE 150 MILHÕES DE KM.\n\nUSADA PARA TORNAR OS CÁLCULOS DENTRO DO SISTEMA SOLAR MAIS PRÁTICOS.\n\nAPLICADA PARA MEDIR ÓRBITAS DE PLANETAS, ASTEROIDES E COMETAS.\n\nAPLICAÇÃO DA UNIDADE ASTRONÔMICA\n\nDE UA PARA QUILÔMETROS: DISTÂNCIA (KM) = UA X 149.597.870.\n\nDE QUILÔMETROS PARA UA: UA = DISTÂNCIA (KM) / 149.597.870.\n\nEXEMPLO: MARTE NÃO ESTÁ A 227 MILHÕES DE KM DO SOL, ESTÁ A APENAS 1,52 UA.\n\nO QUE É UM ANO-LUZ?\n\nÉ A DISTÂNCIA QUE A LUZ PERCORRE EM UM ANO NO VÁCUO.\n\nA LUZ VIAJA A 300.000 KM POR SEGUNDO.\n\n1 ANO-LUZ = CERCA DE 9,46 TRILHÕES DE QUILÔMETROS.\n\nUSADO PARA MEDIR DISTÂNCIAS ALÉM DO SISTEMA SOLAR, ENTRE ESTRELAS E GALÁXIAS.\n\nAPLICAÇÃO DE ANO-LUZ\n\nDISTÂNCIA = VELOCIDADE X TEMPO.\n\n1 ANO-LUZ = 300.000 KM/S X (365 X 24 X 3600).\n\nEXEMPLO: A ESTRELA PROXIMA CENTAURI, A MAIS PRÓXIMA DO SOL, ESTÁ A 4,24 ANOS-LUZ DA TERRA, ISSO SIGNIFICA QUE A LUZ QUE VEMOS DELA HOJE SAIU DE LÁ HÁ MAIS DE 4 ANOS.';

        this.slide = new Slide_Marte(
            this,
            width * 0.03,      // x
            height * 0.05,     // y
            width * 0.94,      // largura
            height * 0.36,     // altura
            32,                // curva
            ['CONHEÇA AS REGIÕES DE MARTE E APRENDA SOBRE AS CARACTERÍSTICAS DE CADA LUGAR!',
            'REGIÕES MAIS ANTIGAS DE MARTE! O SOLO É MUITO IRREGULAR, CHEIO DE CRATERAS DEIXADAS POR METEORITOS.',
            'SÃO REGIÕES PLANAS E JOVENS, FORMADAS POR LAVA QUE ESFRIOU HÁ MUITO TEMPO.', 'GRANDES CRATERAS FORMADAS POR IMPACTOS DE ASTEROIDES, ONDE A PRESSÃO É UM POUCO MAIOR E PODE TER EXISTIDO ÁGUA LÍQUIDA.',
            'SÃO ÁREAS COBERTAS POR UM PÓ FINO E AVERMELHADO, RICO EM ÓXIDO DE FERRO - É ELE QUE DÁ A COR VERMELHA DE MARTE!',
            'AS REGIÕES MAIS FRIAS DE MARTE, PERTO DOS POLOS. TÊM GRANDES QUANTIDADES DE GELO - TANTO DE ÁGUA QUANTO DE CO₂ CONGELADO.'],  // textos
            ['SEJA BEM VINDO(A) À MARTE!', 'TERRAS ALTAS DO SUL', 'PLANÍCIES DO NORTE', 'BACIAS DE IMPACTO', 'REGIÕES EMPOEIRADAS', 'ZONAS POLARES'],  // titulos
            width * 0.2,       // xcor
            height * 0.1,      // ycor
            width * 0.8,       // xcor2
            height * 0.1,      // ycor2
            width * 0.5,       // xTexto
            height * 0.27,     // yTexto
            width * 0.8,       // yLimite (Wrap do texto)
            width * 0.52,      // xTitulo
            height * 0.1,      // yTitulo
            width * 0.92,      // xPlay
            height * 0.17,     // yPlay
            width * 0.072,     // xBotao
            () => { this.scene.start('pergunta_Marte'); }  // novaCena
        );

        this.modal = new Modal(this, width * 0.5, height * 0.5, width / 2, height / 2);
        this.instrucaoLousa = instrucaoLousa;
        this.indicePergunta = 0;
        this.mostrarInstrucao();

        this.events.on('atualizarFonte', () => {
            if (this.modal && this.modal.container && this.modal.container.visible) {
            this.mostrarInstrucao(); 
            }
            if (this.slide) {
            this.slide.atualizarTamanho(); 
            }
        });

        //evento de após o pause, a cena "acorda"
        this.events.on('wake', () => {
            // se o som ativo estiver ativo
            if (config.somAtivo) {
                //ele retoma todos os sons que estavam pausados
                this.sound.resumeAll();
                //verifica se o áudio está tocando
                const som = this.sound.get(this.audioAtual);
                 // se houver um áudio registrado e ele não estiver tocando, inicia novamente
                if (this.audioAtual && (!som || !som.isPlaying)) {
                    this.sound.play(this.audioAtual, { volume: 0.5 });
                }
            }
        });
    }


    mostrarInstrucao() {

        const atual = this.instrucaoLousa[this.indicePergunta];

        const escala = config.fonteEscolhida || 1;

        atual.estiloTitulo.fontSize = `${Math.round(90 * escala)}px`;
        atual.estiloTitulo.wordWrap = { width: Math.round(1100 * escala) };


        atual.acao = () => {
            this.modal.hide();
            this.slide.visivel(true);
            this.audioAtual = 'audioUa';
            if (config.somAtivo) this.sound.play('audioUa', {volume: 0.5});
        };

        this.modal.setPergunta(atual);
        this.modal.show();
    }
}