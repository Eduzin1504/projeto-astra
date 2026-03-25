// Importa a função que criamos (o caminho depende de onde seu arquivo de cena está salvo)
import exibirModalParabenizacao from '../mensagens/mensagem_parabenizacao.js';

export default class cenaParabenizacao extends Phaser.Scene {
    constructor() {
        super({ key: 'cenaParabenizacao' });
    }

    preload() {
        this.load.image('logo', 'style/assets/logo.png');
    }

    create() {
        const { width, height } = this.scale;

        // 1. Coloca a logo na tela
        this.add.image(width * 0.50, height * 0.24, 'logo');

        // 2. Chama o modal com todas as configurações do outro arquivo!
        this.modal = exibirModalParabenizacao(this);
    }
}