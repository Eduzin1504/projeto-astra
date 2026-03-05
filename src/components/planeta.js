import Modal from '../components/modal.js';


export class Planeta {
    constructor(scene, x, y, key, escalaBase = 0.2) {

        this.planeta = scene.add.image(x, y, key)
            .setInteractive({ useHandCursor: true })
            .setScale(escalaBase)
            .setDepth(1);


        this.planeta.on('pointerover', () => {
            scene.tweens.add({
                targets: this.planeta,
                scaleX: escalaBase * 1.3,
                scaleY: escalaBase * 1.3,
                duration: 300,
                ease: 'Sine.easeInOut'
            });
        });

        this.planeta.on('pointerout', () => {
            scene.tweens.add({
                targets: this.planeta,
                scaleX: escalaBase,
                scaleY: escalaBase,
                duration: 300,
                ease: 'Sine.easeInOut'
            }); 
        });
    }
}


export class Terra extends Planeta {
    constructor(scene, x, y) {
        super(scene, x, y, 'terra');


        this.planeta.on('pointerdown', () => {
            scene.scene.start('PrimeiroTutorial');
        });
    }
}