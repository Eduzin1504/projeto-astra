export default class Aterrissagem_terra extends Phaser.Scene {
    constructor() {
        super({ key: 'Aterrissagem_terra' });
    }

    preload() {
    this.load.image('nave', 'style/assets/nave.png');
    this.load.image('base', 'style/assets/base.png');
    this.cameras.main.setBackgroundColor('#00ddff');
}

    create() {
        this.add.image(1200, 750, 'base').setScale(0.6);
        this.nave = this.add.image(1200, 50, 'nave').setScale(0.18);
        this.nave.angle = -38;

            this.tweens.add({
            targets: this.nave,
            y: 575,
            duration: 2000,

            ease:'Quint.easeOut'
        });
        
}
    update() {

    }


}

