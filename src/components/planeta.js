import Modal from '../components/modal.js';

export class Planeta {

    constructor(cena, x, y, chave, escalaBase = 0.2) {

        // sprite interativo com cursor de mão ao passar o mouse
        this.imagemPlaneta = cena.add.image(x, y, chave)
            .setInteractive({ useHandCursor: true })
            .setScale(escalaBase)
            .setDepth(1);

        // aumenta levemente ao hover e restaura ao sair
        this.imagemPlaneta.on('pointerover', () => {
            cena.tweens.add({
                targets:  this.imagemPlaneta,
                scaleX:   escalaBase * 1.3,
                scaleY:   escalaBase * 1.3,
                duration: 300,
                ease:     'Sine.easeInOut'
            });
        });

        this.imagemPlaneta.on('pointerout', () => {
            cena.tweens.add({
                targets:  this.imagemPlaneta,
                scaleX:   escalaBase,
                scaleY:   escalaBase,
                duration: 300,
                ease:     'Sine.easeInOut'
            });
        });
    }
}

export class Terra extends Planeta {

    constructor(cena, x, y) {
        super(cena, x, y, 'terra');

        // clique na Terra inicia o tutorial
        this.imagemPlaneta.on('pointerdown', () => {
            cena.scene.start('Tutorial');
        });
    }
}