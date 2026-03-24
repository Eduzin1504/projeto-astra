import config from '../global/config.js';
export default class Slide {
    constructor(cena, x, y, largura, altura, curva, textos, titulos, xTexto, yTexto, yLimite, xTitulo, yTitulo, xPlay, yPlay, xBotao, novaCena) {
        this.cena = cena;
        this.graphics = cena.add.graphics();
        this.graphics.fillStyle(0xffffff, 1);
        this.graphics.fillRoundedRect(x, y, largura, altura, curva);

        this.listaTextos = textos;
        this.listaTitulo = titulos;
        this.indiceAtual = 0

        this.texto = cena.add.text(xTexto, yTexto, this.listaTextos[this.indiceAtual], {
        //tamanho do texto.
        fontSize: `${Math.round(38 * config.fonteEscolhida)}px`, 
        //tamanho do texto.
        fill: '#000000',
        //alinhamento do texto.
        align: 'left',
        //linha invisível para não ser ultrapassada pelo texto.
        fontFamily: 'APHONT',
        fontStyle: 'bold',
        lineSpacing: 10,
        wordWrap: { width: yLimite },
        });
        

        this.titulo = cena.add.text(xTitulo, yTitulo, this.listaTitulo[this.indiceAtual], {
        //tamanho do título
        fontSize: `${Math.round(60 * config.fonteEscolhida)}px`, 
        //cor do título
        fill: '#000000',
        fontFamily: 'APHONT',
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: yLimite },
        }).setOrigin(0.5);

        //criação dos botões para seguir e voltar. Sendo eles com posição, escala e interatividade.
        this.play = cena.add.image(xPlay, yPlay, 'direita').setScale(0.12).setInteractive();
        this.botao = cena.add.image(xBotao, yPlay, 'esquerda').setScale(0.12).setInteractive();
        this.botao.setVisible(false);

        this.play.on('pointerdown', () => {
            //Se clicado, não sendo o último indice do Array de textos, o botão aumenta o indice atual e, assim, passa de 0 para 1, de 1 para
            //2 e assim respectivamente. Dessa forma, o Array de texto começa a mostrar o próximo item/texto, o que se aplica também para o título.
            if (this.indiceAtual < this.listaTextos.length -1) {
                this.indiceAtual++;
                //dizendo que o texto e título são Text
                this.texto.setText(this.listaTextos[this.indiceAtual]);
                this.titulo.setText(this.listaTitulo[this.indiceAtual]);
                //mostrar o botão para voltar.
                this.botao.setVisible(true);
                //animação de revelação do texto.
                this.escreverTextoAnimado();
            }
            // se ele for o ultimo indice ele vai para a próxima cena.
            else {
                if (typeof novaCena === 'function') {
                    // executa a função
                    novaCena(); 
                } 
                else {
                    // vai para outra cena
                    cena.scene.start(novaCena); 
                }
            }
        });

        this.botao.on('pointerdown', () => {
            //Se clicado, não sendo o último indice do Array de textos, o botão diminui o indice atual e, assim, passa de 2 para 1, de 1 para
            //0 e assim respectivamente. Dessa forma, o Array de texto começa a mostrar o item/texto anterior, o que se aplica também para o título.
            if (this.indiceAtual > 0) {
                //diminui o indice.
                this.indiceAtual--;
                //dizendo que o texto e título são Text.
                this.texto.setText(this.listaTextos[this.indiceAtual]);
                this.titulo.setText(this.listaTitulo[this.indiceAtual]);
                //animação de revelação do texto.
                this.escreverTextoAnimado();
            }
            //configuração de que o botão para voltar não seja mostrado no primeiro slide.
            if (this.indiceAtual === 0) {
                this.botao.setVisible(false);
            }
        });      
        
        this.lousa = cena.add.container(0, 0, [this.graphics, this.texto, this.play, this.botao, this.titulo]);
        this.lousa.setVisible(false);
    }

    escreverTextoAnimado() {
    //variavel textoCompleto será o array de texto com o indice.
        let textoCompleto = this.listaTextos[this.indiceAtual];
        let i = 0;
    
        if (this.eventoTexto) {
            this.eventoTexto.remove(false);
        }

        //o texto começa vazio
        this.texto.setText('');

        //é adicionado letra por letra no novo array de forma a criar uma animação de revelação.
        this.eventoTexto = this.cena.time.addEvent({
            //tempo de execução
            delay: 25,
            //repretição desta lógica
            repeat: textoCompleto.length - 1,
            callback: () => {
                this.texto.text += textoCompleto[i];
                i++;
            }
        });
    }  

        visivel(mostrar) {
            this.lousa.setVisible(mostrar);
            if (mostrar) {
                this.escreverTextoAnimado();
            }
        }

        atualizarTamanho () {
            const escala = config.fonteEscolhida || 1;
            this.texto.setFontSize(`${Math.round(38 * escala)}px`);
            this.titulo.setFontSize(`${Math.round(60 * escala)}px`);
        }
}