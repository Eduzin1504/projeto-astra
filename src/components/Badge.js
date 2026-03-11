export default class Badge{
    constructor(scene, x, y, image) {
        this.badge = scene.physics.add.staticImage(x, y, image).setScale(0.24);
        this.badge.setVisible(false);
    }
    ativar(){
        this.badge.setVisible(true);
    }
}