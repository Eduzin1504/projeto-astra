export default class Aterrissagem_terra extends Phaser.Scene {
    constructor() {
        super({ key: 'Aterrissagem_terra' });
    }
 
    preload() {
    //carregamento dos personagens, elementos e cenário.
    this.load.image('nave', 'style/assets/nave.png');
    this.load.image('base', 'style/assets/base.png');
    this.load.image('nasa', 'style/assets/Nasa.svg');
    this.load.image('fundo', 'style/assets/fundo_terra.png');
    this.load.image('caminho', 'style/assets/caminho.png');
    this.load.image('guia', 'style/assets/cientista-frente.svg');
    this.load.image('pause', 'style/assets/botao_pause.svg');
}

    create() {
        const { width, height } = this.scale;
 
        this.pause = this.add.image(width * 0.95, height * 0.10, 'pause').setScale(0.1).setInteractive();
 
        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //ele começa a tela de configuração e guarda o valor da cena anterior
            this.scene.launch('Pause', { cenaAnterior: 'Aterrissagem_terra' });
            //a tela anterior é "guardada"
            this.scene.sleep();
        });
 
        //adição dos elementos, com as posições específicas, escala e ordem de aparecer na tela.
        this.pause = this.add.image(1220, 650, 'pause').setScale(0.1).setInteractive();
        this.add.image(1280/2, 720/2, 'fundo').setDisplaySize(1280, 720).setDepth(-1);
        this.add.image(560, 500, 'caminho');
        this.add.image(1020, 250, 'nasa').setScale(0.5);
        this.add.image(170, 585, 'base').setScale(0.5);
        this.nave = this.add.image(170, 45, 'nave').setScale(0.27);
        this.guia = this.add.image(700, 450, 'guia').setScale(0.3);

        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //ele começa a tela de configuração e guarda o valor da cena anterior
            this.scene.launch('Pause', { cenaAnterior: 'Aterrissagem_terra' });
            //a tela anterior é "guardada"
            this.scene.sleep();
        });

        //angulação da nava.
        this.nave.angle = -38;
 
        //animação da nave aterrissando.
        this.tweens.add({
            targets: this.nave,
            //posição final da nave.
            y: height * 0.57,
            //duração da animação.
            duration: 2000,
            //Quint.easeOut é o modelo de animação, ou seja, uma queda desacelerada.
            ease: 'Quint.easeOut',
            //quando a animação é completada, a tela é trocada para a próxima.
            onComplete: () => {
                this.scene.start('GuiaAstronauta');
            }
        });
    }
}
