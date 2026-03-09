import Carta from "../components/carta.js"; 
import Carta_Target from "../components/carta_target.js";
import Modal from "../components/modal.js";
import instrucaoLinha from "../mensagens/instrucao_cena_linha_tempo.js";

export default class Cena_linha_tempo extends Phaser.Scene{

    constructor() {
        super({ key: 'Cena_linha_tempo' });
        this.cartaSeguindo = null;
    }

    preload(){
        this.load.image('Via_lactea_Galaxias', './style/assets/Via_lactea_Galaxias.svg');
        this.load.image('Surgimento_do_sistema_solar', './style/assets/Surgimento_do_sistema_solar.svg');
        this.load.image('Origem_da_vida', './style/assets/Origem_da_vida.svg');
        this.load.image('Primeiras_estrelas', './style/assets/Primeiras_estrelas.svg');
        this.load.image('Cartao', './style/assets/Modal_respostas.svg');
    }

    create(){
        const imagens = ['Primeiras_estrelas', 'Via_lactea_Galaxias', 'Surgimento_do_sistema_solar', 'Origem_da_vida'];
        this.correto = [false, false, false, false];
        this.resposta_correta = 1;


        this.target_cartas = this.physics.add.group();
        this.instancias_cartas_target = [];
        for(var i = 0; i < 4; i++){
            var carta_target = new Carta_Target(this, this.target_cartas, 'Cartao', 200+i*300, 530, i)
            carta_target.criar();
            this.instancias_cartas_target.push(carta_target);
        }

        this.cartas = this.physics.add.group();
        this.instancias_cartas = [];

        const posicoes_cartas = [3, 2, 0, 1];

        for(var i = 0; i < 4; i++){
            var pos = posicoes_cartas[i];
            var carta = new Carta(this, this.cartas, imagens[i], 200+pos*300, 290, i)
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
                sprite.getBounds().contains(pointer.x, pointer.y)
            );

            if(cartaClicada){
                this.cartaSeguindo = this.instancias_cartas.find(c => c.sprite === cartaClicada);
            }
        });

        this.instrucaoLinha = instrucaoLinha
        
        this.modal = new Modal(this, 1000, 140, 2, 100);
        this.mostrar_modal();

        this.modal2 = new Modal(this, 800, 400, 2, 275);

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

            if(distancia < 50){
                if(instancia_carta.index === instancia_target.index){
                    this.acertou(instancia_carta, instancia_target);
                }
                else{
                    this.errou(instancia_carta, instancia_target);
                }
            }
        });
    }

    acertou(carta, target){
        this.correto[carta.index] = true;
        console.log('Acertou! Carta index:', carta.index, 'E posição:', target.index);
    }

    errou(carta, target){
        this.correto[carta.index] = false;
        console.log('Errou! Carta:', carta.index, 'E posição:', target.index);
    }

    mostrar_modal(){
        const atual = this.instrucaoLinha[0];
        
        atual.acao = () => {
            this.modal.hide();
            for(var i = 0; i<4; i++){
                if(this.correto[i] == true){
                    this.instancias_cartas_target[i].sprite.setTint(0x00ff00);
                } else{
                    this.instancias_cartas_target[i].sprite.setTint(0xff0000);
                    this.resposta_correta = 0;
                }
            }

            this.mostrar_modal2(); 
        };

        this.modal.setPergunta(atual);
        this.modal.show();
    }

    mostrar_modal2(){
        
        const atual = this.instrucaoLinha[this.resposta_correta+1];

        atual.acao = () => {
            if(this.resposta_correta){
                this.modal2.hide();
                this.time.delayedCall(300, () => {
                    this.scene.start("Terra_Marte");
                });
            }
            else{
                this.modal2.hide();
                this.time.delayedCall(300, () => {
                    this.scene.restart();
                });
            }
        };

        this.modal2.setPergunta(atual);
        this.modal2.show_slow();
        
    }
}
