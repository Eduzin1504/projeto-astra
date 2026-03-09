export default class Aterrissagem_terra extends Phaser.Scene {
    constructor() {
        super({ key: 'Aterrissagem_terra' });
    }

    preload() {
    this.load.image('nave', 'style/assets/nave.png');
    this.load.image('base', 'style/assets/base.png');
    this.load.image('nasa', 'style/assets/nasa.png');
    this.load.image('fundo', 'style/assets/fundo_terra.png');
    this.load.image('caminho', 'style/assets/caminho.png');
}

    create() {
        this.add.image(window.innerWidth/2, window.innerHeight/2, 'fundo').setDisplaySize(window.innerWidth, window.innerHeight).setDepth(-1);
        this.add.image(900, 620, 'caminho');
        this.add.image(1300, 400, 'nasa').setScale(0.85);
        this.add.image(200, 720, 'base').setScale(0.65);
        this.nave = this.add.image(200, 50, 'nave').setScale(0.27);
        this.nave.angle = -38;

            this.tweens.add({
                targets: this.nave,
                y: 510,
                duration: 2000,

                ease:'Quint.easeOut',
                onComplete: () => {
                    // Chama a próxima cena após o giro
                    this.scene.start('Cena_linha_tempo'); 
                }

        });
        
}

}

