import config from '../global/config.js';

export default class Slide_Marte {
    constructor(cena, x, y, largura, altura, curva, textos, titulos, xcor, ycor, xcor2, ycor2, xTexto, yTexto, yLimite, xTitulo, yTitulo, xPlay, yPlay, xBotao, novaCena) {
        this.cena = cena;
        this.graphics = cena.add.graphics();
        this.graphics.fillStyle(0xffffff, 1);
        this.graphics.fillRoundedRect(x, y, largura, altura, curva);

        this.listaTextos = textos;
        this.listaTitulo = titulos;
        this.indiceAtual = 0;
        this.listaCor = ['vazio', 'roxo', 'azul', 'ciano', 'laranja', 'branco']
        // Texto do corpo - Centralizado
        this.texto = cena.add.text(xTexto, yTexto, '', {
            fontSize: '32px', 
            fill: '#000000',
            align: 'center', // Alinhamento interno do texto
            fontFamily: 'APHONT',
            fontStyle: 'bold',
            lineSpacing: 10,
            wordWrap: { width: yLimite },
        }).setOrigin(0.5); // Origem no centro para bater com o xTexto

        // Título - Centralizado
        this.titulo = cena.add.text(xTitulo, yTitulo, this.listaTitulo[this.indiceAtual], {
            fontSize: '45px', 
            fill: '#000000',
            fontFamily: 'APHONT',
            fontStyle: 'bold',
            align: 'center',
            wordWrap: { width: yLimite },
        }).setOrigin(0.5);

        this.cor1 = cena.add.image(xcor, ycor, this.listaCor[this.indiceAtual]).setDepth(101).setScale(0.12);
        this.cor2 = cena.add.image(xcor2, ycor2, this.listaCor[this.indiceAtual]).setDepth(101).setScale(0.12);

        this.cor1.setVisible(false);
        this.cor2.setVisible(false);

        // Botões
        this.play = cena.add.image(xPlay, yPlay, 'direita').setScale(0.12).setInteractive();
        this.botao = cena.add.image(xBotao, yPlay, 'esquerda').setScale(0.12).setInteractive();
        this.botao.setVisible(false);

        this.play.on('pointerdown', () => {
            if (this.indiceAtual < this.listaTextos.length - 1) {
                this.indiceAtual++;
                this.titulo.setText(this.listaTitulo[this.indiceAtual]);

                this.cor1.setTexture(this.listaCor[this.indiceAtual]);
                if (this.listaCor[this.indiceAtual] === 'vazio') {
                    this.cor1.setVisible(false);
                } 
                else {
                    this.cor1.setVisible(true);
                }

                this.cor2.setTexture(this.listaCor[this.indiceAtual]);
                if (this.listaCor[this.indiceAtual] === 'vazio') {
                    this.cor2.setVisible(false);
                } 
                else {
                    this.cor2.setVisible(true);
                }


                this.botao.setVisible(true);
                this.escreverTextoAnimado();
            } else {
                if (typeof novaCena === 'function') {
                    novaCena(); 
                } else {
                    cena.scene.start(novaCena); 
                }
            }
        });

        this.botao.on('pointerdown', () => {
            if (this.indiceAtual > 0) {
                this.indiceAtual--;
                this.titulo.setText(this.listaTitulo[this.indiceAtual]);
                this.escreverTextoAnimado();

                this.cor1.setTexture(this.listaCor[this.indiceAtual]);
                if (this.listaCor[this.indiceAtual] === 'vazio') {
                    this.cor1.setVisible(false);
                } 
                else {
                    this.cor1.setVisible(true);
                }

                this.cor2.setTexture(this.listaCor[this.indiceAtual]);
                if (this.listaCor[this.indiceAtual] === 'vazio') {
                    this.cor2.setVisible(false);
                } 
                else {
                    this.cor2.setVisible(true);
                }

            }
            if (this.indiceAtual === 0) {
                this.botao.setVisible(false);
            }
        });      
        
        // Container com Depth alto para não ficar atrás do mapa
        this.lousa = cena.add.container(0, 0, [this.graphics, this.texto, this.play, this.botao, this.titulo, this.cor1, this.cor2]);
        this.lousa.setDepth(100);
        this.lousa.setVisible(false);
    }

    escreverTextoAnimado() {
        if (this.eventoTexto) {
            this.eventoTexto.remove();
        }

        let textoCompleto = this.listaTextos[this.indiceAtual];
        let i = 0;
        this.texto.setText('');

        this.eventoTexto = this.cena.time.addEvent({
            delay: 25,
            repeat: textoCompleto.length - 1,
            callback: () => {
                if (textoCompleto[i]) {
                    this.texto.text += textoCompleto[i];
                    i++;
                }
            }
        });
    }

    visivel(mostrar) {
        this.lousa.setVisible(mostrar);
        if (mostrar) {
            this.escreverTextoAnimado();
        }
    }

    atualizarTamanho() {
        const escala = config.fonteEscolhida || 1;
        this.texto.setFontSize(`${Math.round(32 * escala)}px`);
        this.titulo.setFontSize(`${Math.round(45 * escala)}px`);
    }
}