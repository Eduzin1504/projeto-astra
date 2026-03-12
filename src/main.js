import BemVindo from './scenes/BemVindo.js';
import Sistema_Solar from './scenes/sistema_solar.js';
import PrimeiroTutorial from './scenes/PrimeiroTutorial.js';
import Tutorial from './scenes/tutorial.js';
import Chegada_terra from './scenes/chegada_terra.js';
import Descida_Terra from './scenes/descida_terra.js';
import Aterrissagem_terra from './scenes/aterrissagem_terra.js';
import GuiaAstronauta from './scenes/GuiaAstronauta.js';
import Lousa from './scenes/lousa.js';
import Terra_Marte from './scenes/Terra_Marte.js';
import AnosLuz from './scenes/Anos-luz.js';
import Cena_linha_tempo from './scenes/cena_linha_tempo.js';
import Cena_zoom from './scenes/cena_telescopio.js';

const config = {
    type: Phaser.AUTO,
    scale: {
        mode: Phaser.Scale.ENVELOP,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: 1280,
        height: 720,
    },
    resolution: window.devicePixelRatio || 1,
    pixelArt: false,
    antialias: true,
    autoRound: true,
    backgroundColor: 'rgb(10,13,48)',
    physics: {
        default: 'arcade',
        arcade: { debug: false }
    },
    scene: [ BemVindo, Sistema_Solar, PrimeiroTutorial, Tutorial, Chegada_terra, Descida_Terra, Aterrissagem_terra, GuiaAstronauta, Lousa, Terra_Marte, AnosLuz, Cena_linha_tempo, Cena_zoom]
};

new Phaser.Game(config);