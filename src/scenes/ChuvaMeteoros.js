import Nave from '../components/nave.js';
import Meteoro from '../components/meteoro.js';

export default class ChuvaMeteoros extends Phaser.Scene {
    constructor(key) {
        super(key);
        this.jogoAtivo = false;
    }

    // Criamos um método para carregar o básico, que pode ser expandido
    preload() {
        this.load.image('nave', 'style/assets/nave.png');
        this.load.image('meteoro', 'style/assets/meteoro.png');
    }

    create() {
        this.meteoros = this.physics.add.group();
        this.nave = new Nave(this);

        // Definimos a profundidade inicial da nave
        this.nave.sprite.setDepth(10); 

        this.gerenciadorMeteoro = new Meteoro(this, this.meteoros);

        this.physics.add.overlap(
            this.nave.sprite,
            this.meteoros,
            (nave, meteoro) => this.aoColidir(nave, meteoro),
            null,
            this
        );

        this.comecarChuva();
    }

    comecarChuva() {
        this.jogoAtivo = true;
        this.physics.world.resume(); 

       
        // Certifica-se de que a nave está visível e na profundidade correta
        this.nave.sprite.setVisible(true);
        this.nave.sprite.setDepth(10); 

        this.timerMeteoros = this.time.addEvent({
            delay: 3500,
            callback: () => {
                // Apenas lança se o jogo estiver ativo para evitar o acúmulo
                if (this.jogoAtivo) {
                    this.gerenciadorMeteoro.lancar();
                }
            },
            loop: true
        });
    }

    pararChuva() {
        this.jogoAtivo = false;
        this.physics.world.pause(); 
        if (this.timerMeteoros) {
            this.timerMeteoros.remove(); 
        }
    }

    update() {
        if (this.jogoAtivo) {
            this.nave.seguirMouse(this.input.x, this.input.y);
            this.gerenciadorMeteoro.limparForaDaTela();
        }
    }

    // Placeholder para ser sobrescrito nas cenas específicas
    aoColidir(nave, meteoro) {
        meteoro.destroy();
    }
}