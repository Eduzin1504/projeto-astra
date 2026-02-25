export default class Meteoro {
    constructor(scene, grupo) {
        this.scene = scene;
        this.grupo = grupo;
    }

    lancar() {
        var yAleatorio = Phaser.Math.Between(50, 550);
        var meteoro = this.grupo.create(1100, yAleatorio, 'meteoro');
        meteoro.setScale(0.2);

        var velocidadeX = Phaser.Math.Between(-200, -400);
        meteoro.setVelocityX(velocidadeX);
        meteoro.setAngularVelocity(Phaser.Math.Between(-150, 150));
    }

    limparForaDaTela() {
        this.grupo.getChildren().forEach(meteoro => {
            if (meteoro.x < -100) {
                meteoro.destroy();
            }
        });
    }
}
