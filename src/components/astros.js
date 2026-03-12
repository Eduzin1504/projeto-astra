import Modal from '../components/modal.js';
import instrucaoTelescopio from '../mensagens/instrucao_telescopio.js';

export default class Astro {
    constructor(scene, x, y, image, scale, index) {
        
        this.index = index;
        this.scene = scene;
        this.star = scene.physics.add.staticImage(x, y, image).setScale(scale);
        this.star.setInteractive();
        this.modal = new Modal(scene, 230, 150, x+200, y, 0xffffff, 20);
        this.instrucaoTelescopio = instrucaoTelescopio;

        
        this.star.on('pointerdown', () => {
            scene.fechar_modais();

            // Fechar o resto dos tween p/ n dar bug
            scene.cameras.main.stopFollow();
            scene.cameras.main.panEffect.reset();
            scene.cameras.main.zoomEffect.reset();

            scene.cameras.main.pan(this.star.x+75, this.star.y, 600, 'Power2');
            scene.cameras.main.zoomTo(2.4, 600, 'Power2');


            const atual = this.instrucaoTelescopio[this.index];

            atual.acao = () => {
                this.scene.badges[this.index].ativar();
                this.scene.badges_conquistados[this.index] = true;
                this.scene.conquistou_badges();
                this.modal.hide_slow();
                this.scene.voltar();
            }


            this.modal.setPergunta(atual);

            this.modal.show_slow();

        });
    }
    hide(){ 
        this.modal.hide();
    }
}
