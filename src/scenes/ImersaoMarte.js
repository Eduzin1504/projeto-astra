import config from '../global/config.js';
import Badge from "../components/Badge.js";
import Modal from "../components/modal.js";
import explicacao from "../mensagens/modal_imersao.js";

export default class ImersaoMarte extends Phaser.Scene
{
    // construtor da cena
    constructor()
    {
        super("ImersaoMarte"); 
    }

    preload() {
        // SVGs
        this.load.image('lente',     'assets/images/Telescópio_de_Marte.svg');
        this.load.image('cenario',   'assets/images/Fundo_Marte_Gelo.svg');
        this.load.image('container', 'assets/images/container.svg');
        this.load.image('carbono',   'assets/images/Carbono.svg');
        this.load.image('poeira',    'assets/images/Poeira.svg');
        this.load.image('rocha',     'assets/images/Rocha.svg');
        this.load.image('gelo',      'assets/images/Gelo.svg');
        this.load.image('energia',   'assets/images/Energia.svg');
        this.load.image('cinza',     'assets/images/Cinza_Vulcânica.svg');
        this.load.image('pause',      'assets/images/botao_pause.svg');

        // Áudios
        this.load.audio('ACinza',   'assets/sounds/Audio_Cinza.mp3');
        this.load.audio('ACO2',     'assets/sounds/Audio_CO2.mp3');
        this.load.audio('AEnergia', 'assets/sounds/Audio_Energia.mp3');
        this.load.audio('AGelo',    'assets/sounds/Audio_Gelo.mp3');
        this.load.audio('APoeira',  'assets/sounds/Audio_Poeira.mp3');
        this.load.audio('ARocha',   'assets/sounds/Audio_Rocha.mp3');
    }

    create ()
    {
        const { width, height } = this.scale;

        const centerX = width / 2;
        const centerY = height / 2;

        // nenhum áudio está ativo ao iniciar a cena
        this.audioAtual = null;
        
        // sistema de pause
        this.pause = this.add.image(width * 0.953, height * 0.902, 'pause').setScale(0.13).setInteractive().setDepth(21);

        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //para todas os audios
            this.sound.pauseAll();
            //"Dorme" a cena e guarda o valor cenaAnterior com o nome da cena atual
            this.scene.launch('Pause', { cenaAnterior: 'ImersaoMarte' });
            this.scene.sleep();
        });

        this.container = this.add.image(100, 380, 'container');
        this.container.setScale(0.8);
        this.container.setDepth(2);

        // container mundo
        this.mundo = this.add.container(centerX, centerY);

        // cenário
        const image = this.add.image(0, 0, 'cenario');
        image.setScale(1.35);
        this.mundo.add(image);

        // coletáveis em posições 
        const carbono = this.add.image(300, -500, 'carbono');
        carbono.setScale(0.3);

        const poeira = this.add.image(-400, -450, 'poeira');
        poeira.setScale(0.3);

        const rocha = this.add.image(170, -50, 'rocha');
        rocha.setScale(0.3);

        const gelo = this.add.image(100, 550, 'gelo');
        gelo.setScale(0.15);

        const energia = this.add.image(-300, 250, 'energia');
        energia.setScale(0.3);

        const cinza = this.add.image(550, 150, 'cinza');
        cinza.setScale(0.2);

        this.mundo.add([carbono, poeira, rocha, gelo, energia, cinza]);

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

            if (this.modalAberto) return;

            const intensidade = 0.9;
            this.mundo.x = centerX + (centerX - pointer.x) * intensidade;
            this.mundo.y = centerY + (centerY - pointer.y) * intensidade;

        });

        // rastreia quais badges já foram desbloqueados pelo jogador
        this.listaAcertos = [false, false, false, false, false, false, false];

        this.listaBadges = [
            new Badge(this, 100, 150, 'carbono'),
            new Badge(this, 100, 240, 'poeira'),
            new Badge(this, 100, 321, 'rocha'),
            new Badge(this, 100, 420, 'gelo'),
            new Badge(this, 100, 510, 'energia'),
            new Badge(this, 100, 600, 'cinza'),
        ];

        this.listaBadges.forEach(badge => {
            badge.imagemBadge.setDepth(10);        
            badge.imagemBadge.setScale(0.08);
        });

        // modal
        this.modalAberto = false;
        this.modal = new Modal(this, 500, 450, 2, 2);
        this.modal.visible = false;

        const hideSlowOriginal = this.modal.hide_slow.bind(this.modal);
        this.modal.hide_slow = () => {
            hideSlowOriginal();
            this.time.delayedCall(400, () => {
                this.modalAberto = false;
                this.tweens.add({
                    targets: this.mundo,
                    x: centerX,
                    y: centerY,
                    duration: 300,
                    ease: 'Power2'
                });
            });
        };

        carbono.setInteractive();
        poeira.setInteractive();
        rocha.setInteractive();
        gelo.setInteractive();
        energia.setInteractive();
        cinza.setInteractive();

        // eventos separados para cada objeto
        carbono.on('pointerdown', () => {
            const index = 0;
            
            explicacao[index].estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
            explicacao[index].estiloDescricao.fontSize = `${Math.round(40 * config.fonteEscolhida)}px`;
            explicacao[index].estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

            // registra o áudio atual para ser retomado ao ligar o som
            this.audioAtual = 'ACO2';
            // Termina qualquer áudio anterior e começa a tocar o áudio deste elemento
            if (config.somAtivo) {
                    this.sound.stopAll();
                    this.sound.play('ACO2', {volume: 0.5});
                }

            explicacao[index].acao = () => {
                if (!this.listaAcertos[index]) {
                    this.listaBadges[index].ativar();
                    this.listaAcertos[index] = true;
                    // Termina o áudio ao fechar o modal
                    if (config.somAtivo) this.sound.stopByKey('ACO2');
                }
                this.verificarConclusao();
            };

            this.modalAberto = true;
            this.modal.setPergunta(explicacao[index]);
            this.modal.show();
        });

        poeira.on('pointerdown', () => {
            const index = 1;

                explicacao[index].estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
                explicacao[index].estiloDescricao.fontSize = `${Math.round(40 * config.fonteEscolhida)}px`;
                explicacao[index].estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

                // registra o áudio atual para ser retomado ao ligar o som
                this.audioAtual = 'APoeira';
                // Termina qualquer áudio anterior e começa a tocar o áudio deste elemento
                if (config.somAtivo) {
                    this.sound.stopAll();
                    this.sound.play('APoeira', {volume: 0.5});
                }

            explicacao[index].acao = () => {
                if (!this.listaAcertos[index]) {
                    this.listaBadges[index].ativar();
                    this.listaAcertos[index] = true;
                    // Termina o áudio ao fechar o modal
                    if (config.somAtivo) this.sound.stopByKey('APoeira');
                }
                this.verificarConclusao();
            };

            this.modalAberto = true;
            this.modal.setPergunta(explicacao[index]);
            this.modal.show();
        });

        rocha.on('pointerdown', () => {
            const index = 2;

                explicacao[index].estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
                explicacao[index].estiloDescricao.fontSize = `${Math.round(40 * config.fonteEscolhida)}px`;
                explicacao[index].estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

                // registra o áudio atual para ser retomado ao ligar o som
                this.audioAtual = 'ARocha';
                // Termina qualquer áudio anterior e começa a tocar o áudio deste elemento
                if (config.somAtivo) {
                    this.sound.stopAll();
                    this.sound.play('ARocha', {volume: 0.5});
                }

            explicacao[index].acao = () => {
                if (!this.listaAcertos[index]) {
                    this.listaBadges[index].ativar();
                    this.listaAcertos[index] = true;
                    // Termina o áudio ao fechar o modal
                    if (config.somAtivo) this.sound.stopByKey('ARocha');
                }
                this.verificarConclusao();
            };
            this.modalAberto = true;

            this.modal.setPergunta(explicacao[index]);
            this.modal.show();
        });

        gelo.on('pointerdown', () => {
            const index = 3;

                explicacao[index].estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
                explicacao[index].estiloDescricao.fontSize = `${Math.round(40 * config.fonteEscolhida)}px`;
                explicacao[index].estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

                // registra o áudio atual para ser retomado ao ligar o som
                this.audioAtual = 'AGelo';
                // Termina qualquer áudio anterior e começa a tocar o áudio deste elemento
                if (config.somAtivo) {
                    this.sound.stopAll();
                    this.sound.play('AGelo', {volume: 0.5});
                }

            explicacao[index].acao = () => {
                if (!this.listaAcertos[index]) {
                    this.listaBadges[index].ativar();
                    this.listaAcertos[index] = true;
                    // Termina o áudio ao fechar o modal
                    if (config.somAtivo) this.sound.stopByKey('AGelo');
                }
                this.verificarConclusao();
            };

            this.modalAberto = true;
            this.modal.setPergunta(explicacao[index]);
            this.modal.show();
        });

        energia.on('pointerdown', () => {
            const index = 4;

                explicacao[index].estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
                explicacao[index].estiloDescricao.fontSize = `${Math.round(40 * config.fonteEscolhida)}px`;
                explicacao[index].estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

                // registra o áudio atual para ser retomado ao ligar o som
                this.audioAtual = 'AEnergia';
                // Termina qualquer áudio anterior e começa a tocar o áudio deste elemento
                if (config.somAtivo) {
                    this.sound.stopAll();
                    this.sound.play('AEnergia', {volume: 0.5});
                }

            explicacao[index].acao = () => {
                if (!this.listaAcertos[index]) {
                    this.listaBadges[index].ativar();
                    this.listaAcertos[index] = true;
                    // Termina o áudio ao fechar o modal
                    if (config.somAtivo) this.sound.stopByKey('AEnergia');
                }
                this.verificarConclusao();
            };

            this.modalAberto = true;
            this.modal.setPergunta(explicacao[index]);
            this.modal.show();
        });

        cinza.on('pointerdown', () => {
            const index = 5;

                explicacao[index].estiloTitulo.fontSize = `${Math.round(80 * config.fonteEscolhida)}px`;
                explicacao[index].estiloDescricao.fontSize = `${Math.round(40 * config.fonteEscolhida)}px`;
                explicacao[index].estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida) };

                // registra o áudio atual para ser retomado ao ligar o som
                this.audioAtual = 'ACinza';
                // Termina qualquer áudio anterior e começa a tocar o áudio deste elemento
                if (config.somAtivo) {
                    this.sound.stopAll();
                    this.sound.play('ACinza', {volume: 0.5});
                }

            explicacao[index].acao = () => {
                if (!this.listaAcertos[index]) {
                    this.listaBadges[index].ativar();
                    this.listaAcertos[index] = true;
                    // Termina o áudio ao fechar o modal
                    if (config.somAtivo) this.sound.stopByKey('ACinza');
                }
                this.verificarConclusao();
            };

            this.modalAberto = true;
            this.modal.setPergunta(explicacao[index]);
            this.modal.show();
        });

        // verifica se todos os badges foram coletados
        this.verificarConclusao = () => {
            const todosColetados = this.listaAcertos.slice(0, 6).every(v => v === true);
            if (todosColetados) {
                this.time.delayedCall(800, () => {
                    this.sound.stopAll()
                    this.scene.start('CriacaoBase');
                });
            }
        };

        //evento de após o pause, a cena "acorda"
        this.events.on('wake', () => {
            // se o som ativo estiver ativo
            if (config.somAtivo) {
                //ele retoma todos os sons que estavam pausados
                this.sound.resumeAll();
                //verifica se o áudio está tocando
                const som = this.sound.get(this.audioAtual);
                 // se houver um áudio registrado e ele não estiver tocando, inicia novamente
                if (this.audioAtual && (!som || !som.isPlaying)) {
                    this.sound.play(this.audioAtual, { volume: 0.5 });
                }
            }
        });

    }
}