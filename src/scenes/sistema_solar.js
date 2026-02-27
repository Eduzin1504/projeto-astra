// importa as classes de lógica Planeta e Terra
import { Planeta, Terra } from '../components/planeta.js';

export default class Sistema_Solar extends Phaser.Scene {
    // construtor da cena
    constructor() {
        super({ key: 'Sistema_Solar' });
    }

    // carrega os assets da cena
    preload() {
        this.load.image('terra', 'style/assets/terra.png');
        this.load.image('venus', 'style/assets/venus.png');
        this.load.image('mercurio', 'style/assets/mercurio.png');
        this.load.image('sol', 'style/assets/sol.png');
    }

    // Método onde os objetos são criados
    create() {
        // guarda a posição vertical central da câmera
        const centerY = this.cameras.main.centerY;

        // largura total da tela
        const w = this.cameras.main.width;
        
        // adiciona o Sol
        this.add.image(0, centerY, 'sol');

        // cria os planetas
        const mercurio = new Planeta(this, w * 0.35, centerY - 100,'mercurio'); // posição um pouco acima do centro
        const venus = new Planeta(this, w * 0.35 + 300,centerY,'venus'); // posição no centro vertical
        const terra = new Terra(this, w * 0.35 + 600,centerY + 100, 'terra'); // abaixo do centro
    }
}
