import Astro from "../components/astros.js"
import Badge from "../components/Badge.js";
import Modal from "../components/modal.js";
import instrucaoTelescopio from "../mensagens/instrucao_telescopio.js";

export default class Cena_zoom extends Phaser.Scene {

    constructor() {
        super({ key: 'Cena_zoom' });
    }

    preload() {
        this.load.image('astro1', './style/assets/Buraco_Negro.svg');
        this.load.image('astro2', './style/assets/Galaxia_Andromeda.svg');
        this.load.image('astro3', './style/assets/Nebulosa.svg');
        this.load.image('Lente', './style/assets/Circulo_de_destaque.svg');
        this.load.image('Container', './style/assets/Coletor_Objetos_Coletaveis.svg');
        this.load.image('Badge1', './style/assets/Medalha_Buraco_Negro.svg')
        this.load.image('Badge2', './style/assets/Medalha_Galaxia_Andromeda.svg')
        this.load.image('Badge3', './style/assets/Medalha_Nubulosa.svg')
    }

    create() {
        this.initialScrollX = this.cameras.main.centerX;
        this.initialScrollY = this.cameras.main.centerY;

        this.badges_conquistados = [false, false, false];

        this.astros = [
            new Astro(this, 775, 120, 'astro1', 0.4, 0),
            new Astro(this, 350, 550, 'astro2', 0.20, 1),
            new Astro(this, 1000, 500, 'astro3', 0.30, 2),
        ];

        this.lente = this.add.image(650, 350, 'Lente').setDepth(-1);
        this.lente.setScale(2.5);
        
        this.container = this.add.image(0, 350, 'Container');
        this.container.setScale(1.2);

        this.badges = [
            new Badge(this, 0, 190, 'Badge1'),
            new Badge(this, 0, 350, 'Badge2'),
            new Badge(this, 0, 510, 'Badge3')
        ]

        this.cameras.main.zoom = 0.8;

        this.input.on('pointerdown', (pointer, objectsClicked) => {
            if (objectsClicked.length === 0) {
                this.voltar();
            }
        });

        this.instrucaoTelescopio = instrucaoTelescopio;
        this.modal_concluído = new Modal(this, 600, 450, 2, 2, 0xffffff, 20);

    }


    fechar_modais(){
        this.astros.forEach(astro => astro.hide());
    }

    voltar(){
        this.cameras.main.pan(this.initialScrollX, this.initialScrollY, 600, 'Power2');
        this.cameras.main.zoomTo(0.8, 600, 'Power2');
        this.fechar_modais();

    }
    conquistou_badges(){
        var true_false = true;
        for(const i in this.badges_conquistados){
            if (!this.badges_conquistados[i]){
                true_false = false;
            }
        }
        if(true_false){
            this.voltar();

           const atual = this.instrucaoTelescopio[3];

            atual.acao = () => {
                console.log("Indo para o Tutorial...");
                this.scene.start("SistemaSolarModal"); 
            };

            this.modal_concluído.setPergunta(atual);
            this.modal_concluído.show_slow();

        }
    }
}