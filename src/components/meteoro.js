export default class Meteoro {

    constructor(cena, grupo) {
        this.cena = cena;
        this.grupo = grupo;
        this.T = 2.6;
    }

    lancar() {
        const { width, height } = this.cena.scale;

        const xi = width + 100;
        const yi = Phaser.Math.Between(height * 0.05, height * 0.95);
        const xf = 100;
        const yf = Phaser.Math.Between(height * 0.1, height * 0.9);

        const velocidadeX = (xf - xi) / this.T;
        const aceleracaoY = 2 * (yf - yi) / (this.T * this.T);

        const elemento = this.grupo.create(xi, yi, 'meteoro');
        elemento.setScale(0.2);
        elemento.setDepth(5);
        elemento.body.allowGravity = false;

        elemento.dados = { velocidadeX, velocidadeY: 0, aceleracaoY, T: this.T, tempoDecorrido: 0 };
    }

    atualizar(delta) {
        const deltaSegundos = delta / 1000;

        
        this.grupo.getChildren().forEach(elemento => {
            if (!elemento.dados) return;
            const dados = elemento.dados;
            if (dados.tempoDecorrido >= dados.T) return;

            dados.tempoDecorrido += deltaSegundos;
            
            console.log(`[MU - Eixo X] Velocidade: ${dados.velocidadeX.toFixed(2)}, Posição X: ${elemento.x.toFixed(2)}`);

            console.log(`[MUV - Eixo Y] Aceleração: ${dados.aceleracaoY.toFixed(2)}, Velocidade Y: ${dados.velocidadeY.toFixed(2)}, Posição Y: ${elemento.y.toFixed(2)}`);

            elemento.x += dados.velocidadeX * deltaSegundos;

            dados.velocidadeY += dados.aceleracaoY * deltaSegundos;
            elemento.y += dados.velocidadeY * deltaSegundos;
        });
    }

    limparForaDaTela() {
        this.grupo.getChildren().forEach(elemento => {
            if (elemento.dados.tempoDecorrido >= elemento.dados.T) elemento.destroy();
        });
    }
}