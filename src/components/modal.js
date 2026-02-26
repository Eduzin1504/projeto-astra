export default class Modal {
    constructor(scene, width, height, color = 0xffffff, radius = 32) {
        this.scene = scene;
        this.width = width;
        this.height = height;
        this.color = color;
        this.radius = radius;
        this.botaoConfirmar = null; // Inicializa a referência
        this.containerBotao = null;

        const x = scene.scale.width / 2;
        const y = scene.scale.height / 2;

        this.container = scene.add.container(x, y);
        this.container.setVisible(false);
        this.drawBackground();
    }

    drawBackground() {
        const bg = this.scene.add.graphics();
        bg.fillStyle(this.color, 1);
        bg.fillRoundedRect(-this.width / 2, -this.height / 2, this.width, this.height, this.radius);
        this.container.add(bg);
    }

    setPergunta(dados) {
        // 1. Limpa tudo para reconstruir
        this.container.removeAll(true);
        this.drawBackground();

        this.alternativaSelecionada = null; // Reseta a seleção
        this.objetosAlternativas = [];

        // --- TÍTULO ---
        const estiloPadraoTitulo = {
            fontSize: '80px',
            fontFamily: 'Poppins',
            color: '#000000',
            fontWeight: '700',
            align: 'center',
            wordWrap: { width: (this.width - 40) * 2 }
        };

        const titulo = this.scene.add.text(
            0, 
            dados.yTitulo || -this.height / 2 + 120, 
            dados.titulo, 
            { ...estiloPadraoTitulo, ...dados.estiloTitulo }
        ).setOrigin(0.5).setScale(0.5);

        // --- DESCRIÇÃO ---
        const estiloPadraoDesc = {
            fontSize: '45px',
            fontFamily: 'Poppins',
            fontWeight: '500',
            color: '#000000',
            align: 'center',
            wordWrap: { width: (this.width - 60) * 2 }
        };

        const descricao = this.scene.add.text(
            0, 
            dados.yDescricao || 0, 
            dados.descricao, 
            { ...estiloPadraoDesc, ...dados.estiloDescricao }
        ).setOrigin(0.5).setScale(0.5);

        // Adiciona título e descrição primeiro
        this.container.add([titulo, descricao]);

        // --- ALTERNATIVAS ---
        if (dados.alternativas && Array.isArray(dados.alternativas)) {
            const larguraAlt = this.width * 0.42; // Largura menor para caber lado a lado
            const alturaAlt = 50;
            const espacamentoX = this.width * 0.45; // Distância horizontal entre colunas
            const espacamentoY = 70; // Distância vertical entre linhas
            let yInicial = dados.yAlternativas || 20;

            dados.alternativas.forEach((textoAlt, index) => {
                // Cálculo de Coluna (0 ou 1) e Linha (0 ou 1)
                const coluna = index % 2; 
                const linha = Math.floor(index / 2);

                // se coluna 0 vai para a esquerda, se 1 vai para a direita
                const posX = (coluna === 0) ? -espacamentoX / 2 : espacamentoX / 2;
                const posY = yInicial + (linha * espacamentoY);

                // o fundo gráfico
                const bgAlt = this.scene.add.graphics();
                bgAlt.fillStyle(0xE0EA99, 1);
                bgAlt.fillRoundedRect(posX - larguraAlt / 2, posY - (alturaAlt / 2), larguraAlt, alturaAlt, 15);

                // texto (centralizado no posX)
                const txtAlt = this.scene.add.text(posX, posY, textoAlt, {
                    fontSize: '30px', // Fonte um pouco menor para caber na coluna
                    fontFamily: 'Poppins',
                    color: '#000000',
                    align: 'center',
                    wordWrap: { width: larguraAlt * 1.7 }
                }).setOrigin(0.5).setScale(0.5);

                // zona de interação
                const zonaAlt = this.scene.add.rectangle(posX, posY, larguraAlt, alturaAlt, 0x000000, 0)
                    .setInteractive({ useHandCursor: true });

                this.objetosAlternativas.push({ graphics: bgAlt, posY, posX, largura: larguraAlt, altura: alturaAlt });

                // evento de clique (com posX e posY atualizados)
                zonaAlt.on('pointerdown', () => {
                    this.alternativaSelecionada = index;
                    if (this.botaoConfirmar) {
                        this.botaoConfirmar.setVisible(true);
                    }
                    this.objetosAlternativas.forEach((obj, i) => {
                        obj.graphics.clear();
                        
                        if (i === index) {
                            // --- ESTADO SELECIONADO ---
                            // borda preta de 4px para dar contraste 
                            obj.graphics.lineStyle(4, 0x000000, 1); 
                            obj.graphics.fillStyle(0xFFFFFF, 1); // Fundo branco 
                        } else {
                            // --- ESTADO NORMAL ---
                            obj.graphics.lineStyle(0); // Sem borda
                            obj.graphics.fillStyle(0xE0EA99, 1); // Cor amarela 
                        }
                        
                        obj.graphics.fillRoundedRect(obj.posX - obj.largura / 2, obj.posY - (obj.altura / 2), obj.largura, obj.altura, 15);
                        obj.graphics.strokeRoundedRect(obj.posX - obj.largura / 2, obj.posY - (obj.altura / 2), obj.largura, obj.altura, 15);
                    });
                });

                this.container.add([bgAlt, txtAlt, zonaAlt]);
            });
        }

        // --- BOTÃO PRINCIPAL ---
        const btnY = dados.yBotao !== undefined ? dados.yBotao : (this.height / 2 - 70);

        const bgBtn = this.scene.add.graphics();
        bgBtn.fillStyle(0xEBD973, 1);
        bgBtn.fillRoundedRect(-120, -30, 240, 60, 20); // Posição relativa ao container do botão

        const txtBtn = this.scene.add.text(0, 0, dados.textoBotao || "Vamos começar", {
            fontSize: '40px',
            fontFamily: 'Poppins',
            fontWeight: '700',
            color: '#000000'
        }).setOrigin(0.5).setScale(0.5);

        const zona = this.scene.add.rectangle(0, 0, 240, 60, 0x000000, 0)
            .setInteractive({ useHandCursor: true });

        // Agrupa tudo em um container para o botão
        this.botaoConfirmar = this.scene.add.container(0, btnY, [bgBtn, txtBtn, zona]);
        
         if (dados.alternativas && dados.alternativas.length > 0) {
            // Se tem alternativas, começa escondido até o usuário clicar em uma
            this.botaoConfirmar.setVisible(false);
        } else {
            // Se não tem alternativas (Instrução/BemVindo), o botão fica visível direto
            this.botaoConfirmar.setVisible(true);
        }

        zona.on('pointerdown', () => {
            if (dados.fecharAoClicar !== false) this.hide(); 
            if (dados.acao) dados.acao();
            
            // Esconde o botão após clicar em confirmar 
            this.botaoConfirmar.setVisible(false);
        });

        this.container.add(this.botaoConfirmar);
    }

    apresentarFeedback(indiceCorreto) {
        this.objetosAlternativas.forEach((obj, i) => {
            obj.graphics.clear();

            let corFinal;
            let alpha = 1;

            if (i === indiceCorreto) {
                // Se for a correta, fica verde
                corFinal = 0x7DA854; 
            } else if (i === this.alternativaSelecionada) {
                // Se escolher a errada, fica vermelha
                corFinal = 0xFF0000; 
            } else {
                // Mantém a cor original (0xEF766D), mas com transparência (0.3)
                corFinal = 0xEF766D; 
                alpha = 0.3; 
            }

            obj.graphics.fillStyle(corFinal, alpha);
            
            // Redesenha usando as propriedades salvas no objeto
            obj.graphics.fillRoundedRect(
                obj.posX - obj.largura / 2, 
                obj.posY - (obj.altura / 2), 
                obj.largura, 
                obj.altura, 
                15
            );
        });
    }

    show() { this.container.setVisible(true); }
    hide() { this.container.setVisible(false); }
    destroy() { this.container.destroy(); }
}