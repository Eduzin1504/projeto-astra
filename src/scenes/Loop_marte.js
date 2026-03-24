export default class loop_marte extends Phaser.Scene {
    constructor() {
        super({ key: 'loop_marte' });
    }

    preload() {
        this.load.image('venus', 'style/assets/venus.png');
        this.load.image('nave', 'style/assets/nave.png');
    }

    create() {
        this.add.image(500, 100, 'venus').setOrigin(0, 0);

        this.nave = this.add.image(0, 0, 'nave').setScale(0.18);
        this.nave.angle = 90;

        this.tweens.add({
            targets: this.nave,
            x: 410,
            y: 310,
            duration: 2000,
            ease: 'Sine.easeInOut',
                        onComplete: () => {
                // Chama a próxima cena após o giro
                this.scene.start('Descida_Terra'); 
            }
        });

    }
}