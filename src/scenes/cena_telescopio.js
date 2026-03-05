import Astro from "../components/astros.js"

export default class Cena_zoom extends Phaser.Scene {

    constructor() {
        super({ key: 'Cena_zoom' });
    }

    preload() {
        this.load.image('astro', './style/assets/star.png');
    }

    create() {
        this.initialScrollX = this.cameras.main.centerX;
        this.initialScrollY = this.cameras.main.centerY;

        this.astros = [
            new Astro(this, 200, 100),
            new Astro(this, 500, 300),
            new Astro(this, 800, 500),
            new Astro(this, 200, 500),
            new Astro(this, 800, 100),
        ];


        this.cameras.main.zoom = 0.5;

        this.input.on('pointerdown', (pointer, objectsClicked) => {
            if (objectsClicked.length === 0) {
                this.cameras.main.pan(this.initialScrollX, this.initialScrollY, 600, 'Power2');
                this.cameras.main.zoomTo(0.5, 600, 'Power2');
                this.fechar_modais();
            }
        });
    }


    fechar_modais(){
        this.astros.forEach(astro => astro.hide());
    }
}