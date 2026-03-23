export default class Chegada_terra extends Phaser.Scene {
    constructor() {
        super({ key: 'Chegada_terra' });
    }

    preload() {
        this.load.image('terra', 'style/assets/terra.png');
        this.load.image('nave', 'style/assets/nave.png');
        this.load.image('pause', 'style/assets/botao_pause.svg');
    }

    create() {
        this.pause = this.add.image(1220, 650, 'pause').setScale(0.1).setInteractive();

        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //ele começa a tela de configuração e guarda o valor da cena anterior
            this.scene.launch('Pause', { cenaAnterior: 'Chegada_terra' });
            //a tela anterior é "guardada"
            this.scene.sleep();
        });

        this.add.image(500, 100, 'terra').setOrigin(0, 0);

        this.nave = this.add.image(0, 0, 'nave').setScale(0.18);
        this.nave.angle = 90;

        this.tweens.add({
            targets: this.nave,
            x: 560,
            y: 460,
            duration: 2000,
            ease: 'Sine.easeInOut',
        });

        this.tweens.add({
            targets: this.nave, 
            angle : 260,
            duration: 1000,
            delay: 1000,
            ease: 'Sine.easeInOut',
            //unica parte que eu alterei para conectar com a tela das perguntas
            onComplete: () => {
                // Chama a próxima cena após o giro
                this.scene.start('Descida_Terra'); 
            }
        });
    }
}