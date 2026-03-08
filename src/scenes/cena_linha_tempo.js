import Carta from "../components/carta.js"; 
import Carta_Target from "../components/carta_target.js";

export default class Cena_linha_tempo extends Phaser.Scene{

    constructor() {
        super({ key: 'Cena_linha_tempo' });
        this.cartaSeguindo = null;
    }

    preload(){
        this.load.image('carta2', './style/assets/placeholders_cartas/cardClubs_2.png');
        this.load.image('carta3', './style/assets/placeholders_cartas/cardClubs_3.png');
        this.load.image('carta4', './style/assets/placeholders_cartas/cardClubs_4.png');
        this.load.image('carta5', './style/assets/placeholders_cartas/cardClubs_5.png');
    }

    create(){
        const imagens = ['carta2', 'carta3', 'carta4', 'carta5'];

        this.target_cartas = this.physics.add.group();
        this.instancias_cartas_target = [];
        for(var i = 0; i < 4; i++){
            var carta_target = new Carta_Target(this, this.target_cartas, imagens[i], 100+i*300, 400, i)
            carta_target.criar();
            this.instancias_cartas_target.push(carta_target);
        }

        this.cartas = this.physics.add.group();
        this.instancias_cartas = [];
        for(var i = 0; i < 4; i++){
            var carta = new Carta(this, this.cartas, imagens[i], 100+i*300, 100, i)
            carta.criar();
            this.instancias_cartas.push(carta);
        }

        this.input.on('pointerdown', (pointer) => {
            if(this.cartaSeguindo){
                this.soltarCarta(pointer);
                return;
            }

            const spritesCartas = this.instancias_cartas.map(c => c.sprite);
            const cartaClicada = spritesCartas.find(sprite =>
                sprite.getBounds().contains(pointer.x, pointer.y) // Se o mouse estiver em cima
            );

            if(cartaClicada){
                this.cartaSeguindo = this.instancias_cartas.find(c => c.sprite === cartaClicada);
            }
        });
    }

    update(){
        if(this.cartaSeguindo){
            this.cartaSeguindo.sprite.x = this.input.activePointer.x;
            this.cartaSeguindo.sprite.y = this.input.activePointer.y;
        }
    }

    soltarCarta(pointer){
        const instancia_carta = this.cartaSeguindo;
        this.cartaSeguindo = null;

        this.instancias_cartas_target.forEach(instancia_target => {
            var distancia = Phaser.Math.Distance.Between(
                instancia_carta.sprite.x, instancia_carta.sprite.y,
                instancia_target.sprite.x, instancia_target.sprite.y
            );

            if(distancia < 50 && instancia_carta.index === instancia_target.index){
                this.acertou(instancia_carta, instancia_target);
            }
        });
    }

    acertou(carta, target){
        console.log('Acertou! Carta index:', carta.index);
    }
}