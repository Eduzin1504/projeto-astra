export default class ImersaoMarte extends Phaser.Scene
{
    // construtor da cena
    constructor()
    {
        super("ImersaoMarte"); 
    }

    preload ()
    {
        this.load.image('lente', './style/assets/Telescópio_de_Marte.svg')
        this.load.image('cenario', './style/assets/ZOOM.png');
        this.load.image('Container',  './style/assets/Coletor_Objetos_Coletaveis.svg');
    }

    create ()
    {
        const { width, height } = this.scale;

        const centerX = width / 2;
        const centerY = height / 2;

        const image = this.add.image(centerX, centerY, 'cenario');

        // máscara círculo
        const shape = this.make.graphics();

        shape.fillStyle(0xffffff);
        shape.beginPath();
        shape.arc(centerX, centerY, 470, 0, Math.PI * 2);
        shape.fillPath();

        const mask = shape.createGeometryMask();
        image.setMask(mask);

        // lente 
        const lente = this.add.image(centerX, centerY, 'lente');
        lente.setScale(0.67);
        lente.y -= 80;
        lente.x += 80;

        lente.setDepth(1); // garante que fica por cima

        // Container
        this.imagemContainer = this.add.image(0, 350, 'Container');
        this.imagemContainer.setScale(0.8);
        this.imagemContainer.x += 100;
        this.imagemContainer.y += 80;
        this.imagemContainer.setDepth(1);

        // movimento do cenário
        this.input.on('pointermove', (pointer) => {

            const intensidade = 0.7;

            image.x = centerX + (centerX - pointer.x) * intensidade;
            image.y = centerY + (centerY - pointer.y) * intensidade;

        });
    }
}