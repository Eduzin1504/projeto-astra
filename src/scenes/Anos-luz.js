import instrucaoLousa from '../mensagens/instrucao_lousa.js';
import Modal from '../components/modal.js';
import Slide from '../components/slide.js';

export default class AnosLuz extends Phaser.Scene {
    constructor() {
        super({ key: 'AnosLuz' });
    }

    preload() {
        this.load.image('direita',   'style/assets/seta_direita.png');
        this.load.image('esquerda',  'style/assets/seta_esquerda.png');
        this.load.image('cientista', 'style/assets/cientista-frente.svg');
        this.load.image('pause',     'style/assets/botao_pause.svg');
    }

    create() {
        const { width, height } = this.scale;

        this.add.image(width * 0.918, height * 0.972, 'cientista').setScale(height / 650).setDepth(11);
        this.pause = this.add.image(width * 0.90, height * 0.166, 'pause').setScale(0.1).setInteractive().setDepth(20);

        this.pause.on('pointerdown', () => {
            this.scene.launch('Pause', { cenaAnterior: 'AnosLuz' });
            this.scene.sleep();
        });

        this.slide = new Slide(
            this,
            width * 0.031,      
            height * 0.083,     
            width * 0.922,      
            height * 0.833,     
            32,                 
            [
                '\n\n\n- É A DISTÂNCIA MÉDIA ENTRE A TERRA E O SOL: CERCA DE 150 MILHÕES DE KM',
                '\n\n\n- USADA PARA TORNAR OS CÁLCULOS DENTRO DO SISTEMA SOLAR MAIS PRÁTICOS',
                '\n\n\n- APLICADA PARA MEDIR ÓRBITAS DE PLANETAS, ASTEROIDES E COMETAS.',
                '\n\n\n- DE UA PARA QUILÔMETROS: DISTÂNCIA (KM) = UA X 149.597.870',
                '\n\n\n- DE QUILÔMETROS PARA UA: UA = DISTÂNCIA (KM) / 149.597.870',
                '\n\n\n- EXEMPLO: MARTE NÃO ESTÁ A 227 MILHÕES DE KM DO SOL — ESTÁ A APENAS 1,52 UA',
                '\n\n\n- É A DISTÂNCIA QUE A LUZ PERCORRE EM UM ANO NO VÁCUO',
                '\n\n\n- A LUZ VIAJA A 300.000 KM POR SEGUNDO',
                '\n\n\n- 1 ANO-LUZ = CERCA DE 9,46 TRILHÕES DE QUILÔMETROS',
                '\n\n\n- USADO PARA MEDIR DISTÂNCIAS ALÉM DO SISTEMA SOLAR, ENTRE ESTRELAS E GALÁXIAS',
                '\n\n\n- DISTÂNCIA = VELOCIDADE X TEMPO',
                '\n\n\n- 1 ANO-LUZ = 300.000 KM/S X (365 X 24 X 3600)',
                '\n\n\n- EXEMPLO: A ESTRELA PROXIMA CENTAURI, A MAIS PRÓXIMA DO SOL, ESTÁ A 4,24 ANOS-LUZ DA TERRA — ISSO SIGNIFICA QUE A LUZ QUE VEMOS DELA HOJE SAIU DE LÁ HÁ MAIS DE 4 ANOS'
            ],
            [
                'O QUE É A UNIDADE ASTRONÔMICA (UA)?',
                'O QUE É A UNIDADE ASTRONÔMICA (UA)?',
                'O QUE É A UNIDADE ASTRONÔMICA (UA)?',
                'APLICAÇÃO DA UNIDADE ASTRONÔMICA',
                'APLICAÇÃO DA UNIDADE ASTRONÔMICA',
                'APLICAÇÃO DA UNIDADE ASTRONÔMICA',
                'O QUE É UM ANO-LUZ?',
                'O QUE É UM ANO-LUZ?',
                'O QUE É UM ANO-LUZ?',
                'O QUE É UM ANO-LUZ?',
                'APLICAÇÃO DE ANO-LUZ',
                'APLICAÇÃO DE ANO-LUZ',
                'APLICAÇÃO DE ANO-LUZ',
            ],
            width * 0.10,       
            height * 0.25,      
            width * 0.75,       
            width * 0.5,        
            height * 0.18,      
            width * 0.75,
            height * 0.81,
            width * 0.18,
            height * 0.795,
            'SistemaSolarModal'
        );

        this.modal = new Modal(this, width * 0.5, height * 0.5, width / 2, height / 2);
        this.instrucaoLousa = instrucaoLousa;
        this.indicePergunta = 0;
        this.mostrarInstrucao();
    }

    mostrarInstrucao() {
        const atual = this.instrucaoLousa[this.indicePergunta];
        atual.acao = () => {
            this.modal.container.destroy();
            this.slide.visivel(true);
        };
        this.modal.setPergunta(atual);
        this.modal.show_slow();
    }
}