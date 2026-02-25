import { Planeta, Terra } from '../components/planeta.js';


export default class Sistema_Solar extends Phaser.Scene {
    constructor() {
        super({ key: 'Sistema_Solar' });
    }

    preload() {
        this.load.image('terra', 'style/assets/terra.png');
        this.load.image('venus', 'style/assets/venus.png');
        this.load.image('mercurio', 'style/assets/mercurio.png');
        this.load.image('sol', 'style/assets/sol.png');
    }

    create() {
        const centerY = this.cameras.main.centerY;
        const w = this.cameras.main.width;
        
        this.add.image(0, centerY, 'sol');

        const mercurio = new Planeta(this, w * 0.35, centerY - 100,'mercurio');
        const venus = new Planeta(this, w * 0.35 + 300,centerY,'venus');
        const terra = new Terra(this, w * 0.35 + 600,centerY + 100, 'terra');
    }
}
