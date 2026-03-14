export default class Descida_Terra extends Phaser.Scene {

    constructor() {
        super({ key: 'Descida_Terra' });
    }

    preload() {
        this.load.image('terra', 'style/assets/terra.png');
        this.load.image('nave',  'style/assets/nave.png');
    }

    create() {
        // planeta posicionado na base da tela como cenário de fundo
        const imagemTerra = this.add.image(600, innerHeight + 500, 'terra');
        imagemTerra.setScale(1.8);

        // nave começa no topo e desce em direção ao planeta
        this.imagemNave = this.add.image(600, 0, 'nave').setScale(0.23);
        this.imagemNave.angle = -35;

        this.tweens.add({
            targets:  this.imagemNave,
            y:        350,
            duration: 1500,
        });

        // avança para a cena de aterrissagem após a animação concluir
        this.time.delayedCall(2500, () => {
            this.scene.start('Aterrissagem_terra');
        });
    }
}