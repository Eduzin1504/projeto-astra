export default class Descida_Terra extends Phaser.Scene{

    constructor() {
        super({ key: 'Descida_Terra' });
    }

    preload() {
        this.load.image('terra', 'style/assets/terra.png');
        this.load.image('nave', 'style/assets/nave.png');
    }

    create() {
        var terra = this.add.image(innerWidth/2, innerHeight+250, 'terra');
        terra.setScale(1.8);

        this.nave = this.add.image(innerWidth/2, 0, 'nave').setScale(0.23);
        this.nave.angle = -35;
        
        this.tweens.add({
            targets: this.nave,
            y: 275,
            duration: 1500,
        });
        
        this.time.delayedCall(2500, () => {
            this.scene.start('Aterrissagem_terra'); 
        });
    }

}