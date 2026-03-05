import Modal from '../components/modal.js';


export default class Astro {
    constructor(scene, x, y) {
       
        this.star = scene.physics.add.staticImage(x, y, 'astro').setScale(0.4);
        this.star.setInteractive();
        this.modal = new Modal(scene, 200, 125, x+200, y, 0xffffff, 20);
        
        this.star.on('pointerdown', () => {
            scene.fechar_modais();

            // Fechar o resto dos tween p/ n dar bug
            scene.cameras.main.stopFollow();
            scene.cameras.main.panEffect.reset();
            scene.cameras.main.zoomEffect.reset();

            scene.cameras.main.pan(this.star.x, this.star.y, 600, 'Power2');
            scene.cameras.main.zoomTo(1.3, 600, 'Power2');
            this.modal.show_slow();
        });
    }
    hide(){
        this.modal.hide();
    }
}
