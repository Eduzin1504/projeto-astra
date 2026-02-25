import Nave from '../components/nave.js';
import Meteoro from '../components/meteoro.js';

export default class Tutorial extends Phaser.Scene {
    constructor() {
        super({ key: 'game' });
        this.jogoAtivo = false;
    }

    preload() {
        this.load.image('nave', 'style/assets/nave.png');
        this.load.image('meteoro', 'style/assets/meteoro.png');
    }

    create() {
        
        this.meteoros = this.physics.add.group();
        this.nave = new Nave(this);
        this.gerenciadorMeteoro = new Meteoro(this, this.meteoros);

        this.physics.add.overlap(
            this.nave.sprite,
            this.meteoros,
            this.colidiuMeteoro,
            null,
            this
        );
        this.comecarJogo(); 
    }

    comecarJogo() {
        if (!this.jogoAtivo) {
            this.jogoAtivo = true;
            this.nave.mostrar();
            this.time.addEvent({
                delay: 1500,
                callback: () => this.gerenciadorMeteoro.lancar(),
                loop: true
            });
            this.time.delayedCall(20000, () => {
                window.location.href = "chegada_terra.html";
            });
        }
    }

    update() {
        if (this.jogoAtivo) {
            this.nave.seguirMouse(this.input.x, this.input.y);
            this.gerenciadorMeteoro.limparForaDaTela();
        }
    }

    colidiuMeteoro(nave_, meteoro_) {
        meteoro_.destroy();
        this.scene.pause();
    }
}