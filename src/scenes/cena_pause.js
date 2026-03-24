import Botao from '../components/botoes.js';
import config from '../global/config.js';

export default class Pause extends Phaser.Scene {
    constructor() {
        super({ key: 'Pause' });
    }

    preload () {

    }

    create (data) {
        
        this.cenaAnterior = data?.cenaAnterior;

        this.overlay = this.add.rectangle(640, 360, 1280, 720, 0x0A0D30, 1);
         //retângulo que sempre aparece
        this.graphics = this.add.graphics();
        this.graphics.fillStyle(0xffffff, 1);
        this.graphics.fillRoundedRect(240, 60, 800, 600, 32); 

        //tela 1 de opções de configuração: som, fonte e voltar.
        this.som = new Botao(this, 640, 450, 'SOM');
        this.fonte = new Botao(this, 640, 320, 'FONTE');
        this.voltar = new Botao(this, 640, 580, 'VOLTAR');

        //tela 2 de opções de som: ligado, desligado e voltar.
        this.voltar2 = new Botao(this, 640, 580, 'VOLTAR');
        this.ligado = new Botao(this, 420, 200, 'LIGADO');
        this.desligado = new Botao(this, 860, 200, 'DESLIGADO');

        //tela 3 de opções de tamanho de fonte: pequeno, médio, grande e voltar. 
        this.voltar3 = new Botao(this, 640, 580, 'VOLTAR');
        this.pequeno = new Botao(this, 380, 380, 'PEQUENO');
        this.medio = new Botao(this, 640, 380, 'MÉDIO');
        this.grande = new Botao(this, 900, 380, 'GRANDE');

        this.texto1 = this.add.text(640, 170, 'CONFIGURAÇÕES', {
            fontSize: `${Math.round(38 * config.fonteEscolhida)}px`, 
            //tamanho do texto.
            fill: '#000000',
            //alinhamento do texto.
            align: 'center',
            //linha invisível para não ser ultrapassada pelo texto.
            fontFamily: 'APHONT',
            fontStyle: 'bold',
        }).setOrigin(0.5);

        this.texto2 = this.add.text(640, 100, 'SOM', {
            fontSize: `${Math.round(38 * config.fonteEscolhida)}px`, 
            //tamanho do texto.
            fill: '#000000',
            //alinhamento do texto.
            align: 'center',
            //linha invisível para não ser ultrapassada pelo texto.
            fontFamily: 'APHONT',
            fontStyle: 'bold',
        }).setOrigin(0.5);

        this.texto3 = this.add.text(640, 100, 'FONTE', {
            fontSize: `${Math.round(38 * config.fonteEscolhida)}px`, 
            //tamanho do texto.
            fill: '#000000',
            //alinhamento do texto.
            align: 'center',
            //linha invisível para não ser ultrapassada pelo texto.
            fontFamily: 'APHONT',
            fontStyle: 'bold',
        }).setOrigin(0.5);

        this.texto4 = this.add.text(460, 250, 'TAMANHO DA FONTE:', {
            fontSize: `${Math.round(38 * config.fonteEscolhida)}px`, 
            //tamanho do texto.
            fill: '#000000',
            //alinhamento do texto.
            align: 'center',
            //linha invisível para não ser ultrapassada pelo texto.
            fontFamily: 'APHONT',
            fontStyle: 'bold',
        }).setOrigin(0.5);

        this.som.caixa.on('pointerdown', () =>{
            this.mostrarTela1(false);
            this.mostrarTela2(true);
        })

        this.fonte.caixa.on('pointerdown', () =>{
            this.mostrarTela1(false);
            this.mostrarTela2(false);
            this.mostrarTela3(true);
        })

        this.voltar2.caixa.on('pointerdown', () =>{
            this.mostrarTela1(true);
            this.mostrarTela2(false);
        })

        this.voltar3.caixa.on('pointerdown', () =>{
            this.mostrarTela1(true);
            this.mostrarTela2(false);
            this.mostrarTela3(false);
        })

        this.pequeno.caixa.on('pointerdown', () =>{
            config.fonteEscolhida = 0.75;
            this.scene.restart();
        })

        this.medio.caixa.on('pointerdown', () =>{
            config.fonteEscolhida = 1;
            this.scene.restart();
        })

        this.grande.caixa.on('pointerdown', () =>{
            config.fonteEscolhida = 1.25;
            this.scene.restart();
        })
        
        this.voltar.caixa.on('pointerdown', () => {
            this.scene.stop('Pause');
            this.scene.wake(this.cenaAnterior);
            this.scene.get(this.cenaAnterior).events.emit('atualizarFonte');
        });

        this.tela1 = this.add.container(0, 0, [this.som.caixa, this.som.botao, this.fonte.caixa, this.fonte.botao, this.voltar.caixa, this.voltar.botao, this.texto1]);
        this.tela2 = this.add.container(0, 0, [this.ligado.caixa, this.ligado.botao, this.desligado.caixa, this.desligado.botao, this.voltar2.caixa, this.voltar2.botao, this.texto2]);
        this.tela3 = this.add.container(0, 0, [this.pequeno.caixa, this.pequeno.botao, this.medio.caixa, this.medio.botao, this.grande.caixa, this.grande.botao, this.voltar3.caixa, this.voltar3.botao, this.texto3, this.texto4]);

        this.mostrarTela1(true);
        this.mostrarTela2(false);
        this.mostrarTela3(false);
        
    }

        mostrarTela1(mostrar) {
            this.tela1.setVisible(mostrar);

        }
        mostrarTela2(visivel) {
            this.tela2.setVisible(visivel);

        }
        mostrarTela3(show) {
            this.tela3.setVisible(show);
        }
        
}
