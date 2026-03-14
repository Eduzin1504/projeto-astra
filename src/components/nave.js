export default class Nave {

    constructor(cena) {
        this.cena = cena;

        // sprite da nave começa oculto até a fase iniciar
        this.sprite = cena.physics.add.image(150, 300, 'nave');
        this.sprite.setScale(0.18);
        this.sprite.setCollideWorldBounds(true);
        this.sprite.setVisible(false);
        this.sprite.angle = 50;
    }

    mostrar() {
        this.sprite.setPosition(150, 300);
        this.sprite.setVisible(true);
    }

    seguirMouse(inputX, inputY) {
        // interpolação suave para evitar movimento brusco
        this.sprite.x = Phaser.Math.Linear(this.sprite.x, inputX, 0.1);
        this.sprite.y = Phaser.Math.Linear(this.sprite.y, inputY, 0.1);
    }
}