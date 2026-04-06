import config from '../global/config.js';
export default class TextScroll {
    constructor(scene, x, y, texto, largura, altura) {
        this.scrollY    = 0;
        this.velocidade = 2.0;
        this.direcao    = 0;
        this.largura    = largura;

        const style = { 
            fontSize: `${Math.round(42 * config.fonteEscolhida)}px`, 
            fontFamily: 'APHONT',
            fontStyle: 'bold',
            color: '#0A0A0A',
            wordWrap: { width: largura, useAdvancedWrap: true },
            lineSpacing: 10
        };

        this.container = scene.add.container(x, y);
        this.textoObjeto = scene.add.text(0, 0, texto, style);
        this.container.add(this.textoObjeto);

        this.alturaTotal = this.textoObjeto.height;

        const maskShape = scene.add.graphics();
        maskShape.fillRect(x, y, largura, altura);
        this.container.setMask(maskShape.createGeometryMask());

        this.zona = scene.add.zone(x, y, largura, altura)
            .setOrigin(0)
            .setInteractive()
            .on('pointermove', p => {
                const rel = (p.y - y) / altura;
                if (rel < 0.4) this.direcao = -1;
                else if (rel > 0.6) this.direcao =  1;
                else this.direcao =  0;
            })
            .on('pointerout', () => this.direcao = 0);

        scene.events.on('update', () => {
            if (this.direcao === 0) return;

            const maxScroll = Math.max(0, this.alturaTotal - altura);
            
            this.scrollY = Phaser.Math.Clamp(
                this.scrollY + this.velocidade * this.direcao, 
                0, 
                maxScroll
            );

            this.container.setY(y - this.scrollY);
        });
    }

    setVisivel(mostrar) {
        this.container.setVisible(mostrar);
        this.zona.setVisible(mostrar);
    }

    atualizarTamanhoFonte() { 
        const escala = config.fonteEscolhida || 1;
        this.textoObjeto.setFontSize(`${Math.round(42 * escala)}px`);
        this.alturaTotal = this.textoObjeto.height;
        this.textoObjeto.setWordWrapWidth(this.largura);
    } 
}