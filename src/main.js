import BemVindo from './scenes/BemVindo.js';
import Terra_Marte from './scenes/Terra_Marte.js';
import PrimeiroTutorial from './scenes/PrimeiroTutorial.js';
import Tutorial from './scenes/tutorial.js';
import Chegada_terra from './scenes/chegada_terra.js';
import Sistema_Solar from './scenes/sistema_solar.js';
import Descida_Terra from './scenes/descida_terra.js';
import Aterrissagem_terra from './scenes/aterrissagem_terra.js';
import Lousa from './scenes/lousa.js';
import Descida_Terra from './scenes/descida_terra.js'
import Cena_zoom from './scenes/cena_telescopio.js';
import Cena_linha_tempo from './scenes/cena_linha_tempo.js';
import GuiaAstronauta from './scenes/GuiaAstronauta.js';

const config = {
    type: Phaser.AUTO, 
    // captura a largura e altura da janela do navegador
    width: window.innerWidth, 
    height: window.innerHeight, 
    resolution: window.devicePixelRatio || 1, 
    pixelArt: false, // Garante que não tente "pixelar" as bordas
    antialias: true,
    autoRound: true,
    backgroundColor: 'rgb(10,13,48)',
    physics: { 
        default: 'arcade',
        arcade: { debug: false }
    },
    // escala para responsividade
    scale: {
        mode: Phaser.Scale.FIT, // ajusta o jogo para caber na tela
        autoCenter: Phaser.Scale.CENTER_BOTH // centraliza vertical e horizontalmente
    },
    scene: [BemVindo, Chegada_terra, Descida_Terra, Sistema_Solar, PrimeiroTutorial, Tutorial, Aterrissagem_terra, Lousa, Terra_Marte, Cena_linha_tempo, Cena_zoom, GuiaAstronauta]

};

new Phaser.Game(config);