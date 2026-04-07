import config from '../global/config.js'
export default class Botao {
    constructor(cena,larguraCaixa, x, y, texto) {

        this.cena = cena;

        const largura = larguraCaixa;
        const altura = 70
        const caixaX = x - largura/2;
        const caixaY = y - altura/2;

        const caixa = cena.add.graphics();

        function pintarCaixa(cor) {
                caixa.clear();
                caixa.fillStyle(cor, 1);
                caixa.lineStyle(3, 0x000000, 1);
                caixa.fillRoundedRect(caixaX, caixaY, largura, altura, 32);
                caixa.strokeRoundedRect(caixaX, caixaY, largura, altura, 32);
        }

        pintarCaixa(0xffffff);

        const botao = cena.add.text(x, y, texto, {
            fontFamily: 'APHONT',
            fontSize: `${Math.round(32 * config.fonteEscolhida)}px`,
            color: '#000000',
        }).setPadding(32).setOrigin(0.5);
        

        caixa.setInteractive(    
            new Phaser.Geom.Rectangle(caixaX, caixaY, largura, altura),
            Phaser.Geom.Rectangle.Contains
        );

        caixa.on('pointerover', () => {
            pintarCaixa(0xFFDE59);
        });

        caixa.on('pointerout', () => {
            pintarCaixa(0xffffff);
        });

        caixa.setDepth(1);
        botao.setDepth(2);

        this.botao = botao;
        this.caixa = caixa;
    }          
}
