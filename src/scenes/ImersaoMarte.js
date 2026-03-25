import config from '../global/config.js';
import Badge from "../components/Badge.js";
import Modal from "../components/modal.js";
import explicacao from "../mensagens/modal_imersao.js"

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
        this.load.image('container',  './style/assets/container.svg');
        this.load.image('carbono', './style/assets/caminho.png');
        this.load.image('poeira', './style/assets/venus.png');
        this.load.image('rocha', './style/assets/Pause.svg');
        this.load.image('gelo', './style/assets/Pause.svg');
        this.load.image('basalto', './style/assets/Pause.svg');
        this.load.image('energia', './style/assets/Pause.svg');
        this.load.image('cinza', './style/assets/Pause.svg');
    }

    create ()
    {
        const { width, height } = this.scale;

        const centerX = width / 2;
        const centerY = height / 2;

        this.container = this.add.image(width * 0.08, height * 0.53, 'container');
        this.container.setScale(0.6);
        this.container.setDepth(2);

        // container mundo
        this.mundo = this.add.container(centerX, centerY);

        // cenário
        const image = this.add.image(0, 0, 'cenario');
        this.mundo.add(image);

        // coletáveis em posições 
        const carbono = this.add.image(width * -0.16, height * 0.14, 'carbono');
        carbono.setScale(0.2);

        const poeira = this.add.image(width * 0.12, height * -0.07, 'poeira');
        poeira.setScale(0.1);

        const rocha = this.add.image(width * 0.12, height * -0.07, 'rocha');
        rocha.setScale(0.1);

        const gelo = this.add.image(width * 0.12, height * -0.07, 'gelo');
        gelo.setScale(0.1);

        const basalto = this.add.image(width * 0.23, height * 0.28, 'basalto');
        basalto.setScale(0.1);

        const energia = this.add.image(width * 0.08, height * 0.28, 'energia');
        energia.setScale(0.1);

        const cinza = this.add.image(width * 0.08, height * 0.28, 'cinza');
        cinza.setScale(0.1);

        this.mundo.add([carbono, poeira, rocha, gelo, basalto, energia, cinza]);

        // máscara (continua igual)
        const shape = this.make.graphics();
        shape.fillStyle(0xffffff);
        shape.beginPath();
        shape.arc(centerX, centerY, height * 0.65, 0, Math.PI * 2);
        shape.fillPath();

        const mask = shape.createGeometryMask();
        image.setMask(mask);

        // lente (fica fora do mundo)
        const lente = this.add.image(centerX, centerY, 'lente');
        lente.setScale(0.67);
        lente.y -= (height * 0.11);
        lente.x += (width * 0.06);
        lente.setDepth(1);

        // movimento do container
        this.input.on('pointermove', (pointer) => {

            const intensidade = 0.9;

            this.mundo.x = centerX + (centerX - pointer.x) * intensidade;
            this.mundo.y = centerY + (centerY - pointer.y) * intensidade;

        });

        // rastreia quais badges já foram desbloqueados pelo jogador
        this.listaAcertos = [false, false, false, false, false, false, false];

        this.listaBadges = [
            new Badge(this, width * 0.08, height * 0.35, 'carbono'),
            new Badge(this, width * 0.08, height * 0.42, 'poeira'),
            new Badge(this, width * 0.08, height * 0.49, 'rocha'),
            new Badge(this, width * 0.08, height * 0.56, 'gelo'),
            new Badge(this, width * 0.08, height * 0.63, 'basalto'),
            new Badge(this, width * 0.08, height * 0.69, 'energia'),
            new Badge(this, width * 0.08, height * 0.76, 'cinza'),
        ];

        this.listaBadges.forEach(badge => {
            badge.imagemBadge.setDepth(10);        
            badge.imagemBadge.setScale(0.1);
        });

        // modal
        this.modal = new Modal(this, width * 0.39, height * 0.49, 2, 2);
        this.modal.visible = false;

        carbono.setInteractive();
        poeira.setInteractive();
        rocha.setInteractive();
        gelo.setInteractive();
        basalto.setInteractive();
        energia.setInteractive();
        cinza.setInteractive();

        // eventos separados para cada objeto
        carbono.on('pointerdown', () => {
            const index = 0;
        
            explicacao[index].estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
            explicacao[index].estiloDescricao.fontSize = `${Math.round(40 * config.fonteEscolhida)}px`;
            explicacao[index].estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

            explicacao[index].acao = () => {
                console.log("ACIONOU");
                this.listaBadges[index].ativar();
                this.listaAcertos[index] = true;
            };

            this.modal.setPergunta(explicacao[index]);
            this.modal.show();
        });

        poeira.on('pointerdown', () => {
            const index = 1;

                explicacao[index].estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
                explicacao[index].estiloDescricao.fontSize = `${Math.round(40 * config.fonteEscolhida)}px`;
                explicacao[index].estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

            explicacao[index].acao = () => {
                if (!this.listaAcertos[index]) {
                    this.listaBadges[index].ativar();
                    this.listaAcertos[index] = true;
                }
            };

            this.modal.setPergunta(explicacao[index]);
            this.modal.show();
        });

        rocha.on('pointerdown', () => {
            const index = 2;

                explicacao[index].estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
                explicacao[index].estiloDescricao.fontSize = `${Math.round(40 * config.fonteEscolhida)}px`;
                explicacao[index].estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

            explicacao[index].acao = () => {
                if (!this.listaAcertos[index]) {
                    this.listaBadges[index].ativar();
                    this.listaAcertos[index] = true;
                }
            };

            this.modal.setPergunta(explicacao[index]);
            this.modal.show();
        });

        gelo.on('pointerdown', () => {
            const index = 3;

                explicacao[index].estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
                explicacao[index].estiloDescricao.fontSize = `${Math.round(40 * config.fonteEscolhida)}px`;
                explicacao[index].estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

            explicacao[index].acao = () => {
                if (!this.listaAcertos[index]) {
                    this.listaBadges[index].ativar();
                    this.listaAcertos[index] = true;
                }
            };

            this.modal.setPergunta(explicacao[index]);
            this.modal.show();
        });

        basalto.on('pointerdown', () => {
            const index = 4;

                explicacao[index].estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
                explicacao[index].estiloDescricao.fontSize = `${Math.round(40 * config.fonteEscolhida)}px`;
                explicacao[index].estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

            explicacao[index].acao = () => {
                if (!this.listaAcertos[index]) {
                    this.listaBadges[index].ativar();
                    this.listaAcertos[index] = true;
                }
            };

            this.modal.setPergunta(explicacao[index]);
            this.modal.show();
        });

        energia.on('pointerdown', () => {
            const index = 5;

                explicacao[index].estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
                explicacao[index].estiloDescricao.fontSize = `${Math.round(40 * config.fonteEscolhida)}px`;
                explicacao[index].estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

            explicacao[index].acao = () => {
                if (!this.listaAcertos[index]) {
                    this.listaBadges[index].ativar();
                    this.listaAcertos[index] = true;
                }
            };

            this.modal.setPergunta(explicacao[index]);
            this.modal.show();
        });

        cinza.on('pointerdown', () => {
            const index = 6;

                explicacao[index].estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
                explicacao[index].estiloDescricao.fontSize = `${Math.round(40 * config.fonteEscolhida)}px`;
                explicacao[index].estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

            explicacao[index].acao = () => {
                if (!this.listaAcertos[index]) {
                    this.listaBadges[index].ativar();
                    this.listaAcertos[index] = true;
                }
            };

            this.modal.setPergunta(explicacao[index]);
            this.modal.show();
        });

    }
}