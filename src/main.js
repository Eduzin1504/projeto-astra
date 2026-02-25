import Tutorial from './scenes/tutorial.js';
import Chegada_terra from './scenes/chegada_terra.js';
import Sistema_Solar from './scenes/sistema_solar.js';

const config = {
    type: Phaser.AUTO,
    // captura a largura e altura da janela do navegador
    width: window.innerWidth,
    height: window.innerHeight,
    transparent: false,
    backgroundColor: '#0A0D30',
    physics: {
        default: 'arcade',
        arcade: { debug: false }
    },
    // escala para responsividade
    scale: {
        mode: Phaser.Scale.FIT, // ajusta o jogo para caber na tela
        autoCenter: Phaser.Scale.CENTER_BOTH // centraliza vertical e horizontalmente
    },
    scene: [Sistema_Solar, Tutorial, Chegada_terra]
};

new Phaser.Game(config);