import Slide_Marte from '../components/slide_marte.js';
import config from '../global/config.js';

export default class RegioesMarte extends Phaser.Scene {
    constructor() {
        super({ key: 'RegioesMarte' });
    }

    preload() {
        this.load.image('mapa', 'style/assets/Mapa_Marte.svg');
        this.load.image('direita',   'style/assets/seta_direita.png');
        this.load.image('esquerda',  'style/assets/seta_esquerda.png');
        this.load.image('branco', 'style/assets/Bola_Branca.svg');
        this.load.image('laranja', 'style/assets/Bola_Laranja.svg');
        this.load.image('ciano', 'style/assets/Bola_Ciano.svg');
        this.load.image('azul', 'style/assets/Bola_Azul.svg');
        this.load.image('roxo', 'style/assets/Bola_Roxa.svg');
        this.load.image('vazio', 'style/assets/Bola_Branca.svg');
        this.load.image('pause', 'style/assets/botao_pause.svg');
    }

    create () {
        const { width, height } = this.scale;

        this.pause = this.add.image(width * 0.95, height * 0.9, 'pause').setScale(0.1).setInteractive().setDepth(108);

        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //ele começa a tela de configuração e guarda o valor da cena anterior
            this.scene.launch('Pause', { cenaAnterior: 'RegioesMarte' });
            //a tela anterior é "guardada"
            this.scene.sleep();
        });

        this.add.image(width * 0.5, height * 0.68, 'mapa').setScale(0.73);

       //classe slide_marte aplicada
        this.slide = new Slide_Marte(
    this,
    width * 0.03,
    height * 0.05,
    width * 0.94,
    height * 0.36,
    32,
    ['CONHEÇA AS REGIÕES DE MARTE E APRENDA SOBRE AS CARACTERÍSTICAS DE CADA LUGAR!',
    'REGIÕES MAIS ANTIGAS DE MARTE! O SOLO É MUITO IRREGULAR, CHEIO DE CRATERAS DEIXADAS POR METEORITOS.',
    'SÃO REGIÕES PLANAS E JOVENS, FORMADAS POR LAVA QUE ESFRIOU HÁ MUITO TEMPO.', 'GRANDES CRATERAS FORMADAS POR IMPACTOS DE ASTEROIDES, ONDE A PRESSÃO É UM POUCO MAIOR E PODE TER EXISTIDO ÁGUA LÍQUIDA.',
    'SÃO ÁREAS COBERTAS POR UM PÓ FINO E AVERMELHADO, RICO EM ÓXIDO DE FERRO - É ELE QUE DÁ A COR VERMELHA DE MARTE!',
    'AS REGIÕES MAIS FRIAS DE MARTE, PERTO DOS POLOS. TÊM GRANDES QUANTIDADES DE GELO - TANTO DE ÁGUA QUANTO DE CO₂ CONGELADO.'], 
    ['SEJA BEM VINDO(A) À MARTE!', 'TERRAS ALTAS DO SUL', 'PLANÍCIES DO NORTE', 'BACIAS DE IMPACTO', 'REGIÕES EMPOEIRADAS', 'ZONAS POLARES'], 
    width * 0.2, 
    height * 0.1,
    width * 0.8, 
    height * 0.1,
    width * 0.5,
    height * 0.27,
    width * 0.8,
    width * 0.52,
    height * 0.1,
    width * 0.92,
    height * 0.17,
    width * 0.072,
    () => { this.scene.start('pergunta_Marte'); }
    ); 

    // Só depois você chama a função
    this.slide.visivel(true);
    
    //atualiza o tamanho da fonte
    this.events.on('wake', () => {
        this.slide.atualizarTamanho();
    });

    }

}