export default class Meteoro {

    constructor(cena, grupo) {
        this.cena   = cena;
        this.grupo  = grupo;
    }

    lancar() {
        const posicaoYAleatoria = Phaser.Math.Between(50, 550);
        const spritemeteoro     = this.grupo.create(outerWidth, posicaoYAleatoria, 'meteoro');

        spritemeteoro.setScale(0.2);
        spritemeteoro.setDepth(5); // atrás da nave (10) e do modal (100)

        const velocidadeX = Phaser.Math.Between(-200, -400);
        spritemeteoro.setVelocityX(velocidadeX);
        spritemeteoro.setAngularVelocity(Phaser.Math.Between(-150, 150));
    }

    limparForaDaTela() {
        // destrói meteoros que saíram pelo lado esquerdo da tela
        this.grupo.getChildren().forEach(spritemeteoro => {
            if (spritemeteoro.x < -100) {
                spritemeteoro.destroy();
            }
        });
    }
}