import Modal from '../components/modal.js';

export default class Lousa extends Phaser.Scene {
    constructor() {
        super({ key: 'Lousa' });
    }

    preload(){

    }

    create() {
        this.modal = new Modal(this, 600, 400);
        this.modal.show()
        
    }
    update() {

    }


}
