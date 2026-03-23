// Importa o array de instruções exibidas na lousa (modal introdutório)
import instrucaoLousa from '../mensagens/instrucao_lousa.js';
// Importa o componente de modal reutilizável
import modal from '../components/modal.js';

/**
 * Cena AnosLuz — apresenta conteúdo educativo sobre
 * Unidade Astronômica (UA) e Ano-Luz em formato de slides.
 */
export default class AnosLuz extends Phaser.Scene {
    constructor() {
        super({ key: 'AnosLuz' });
    }

    // Campos da cena
    graphics;    // fundo branco arredondado dos slides
    texto;       // texto de conteúdo do slide atual
    titulo;      // título do slide atual
    play;        // botão de seta para avançar (direita)
    botao;       // botão de seta para voltar (esquerda)
    listaTextos; // array com os textos de cada slide
    resultado;   // (reservado para uso futuro)

    preload() {
        // Carrega os assets de imagem usados na cena
        this.load.image('direita',   'style/assets/seta_direita.png');
        this.load.image('esquerda',  'style/assets/seta_esquerda.png');
        this.load.image('cientista', 'style/assets/cientista-frente.svg');
        this.load.image('pause', 'style/assets/botao_pause.svg');
    }

    create() {
        // Adiciona o personagem cientista no canto inferior direito
        this.pause = this.add.image(1220, 70, 'pause').setScale(0.1).setInteractive();

        //se o botão de pause for clicado
        this.pause.on('pointerdown', () => {
            //ele começa a tela de configuração e guarda o valor da cena anterior
            this.scene.launch('Pause', { cenaAnterior: 'AnosLuz' });
            //a tela anterior é "guardada"
            this.scene.sleep();
        });

        this.cientista = this.add.image(1200, 700, 'cientista').setScale(1.1).setDepth(11);

        // Inicializa o modal de instrução e exibe antes dos slides
        this.instrucaoLousa  = instrucaoLousa;
        this.indicePergunta  = 0;
        this.modal           = new modal(this, 640, 360, 2, 2);
        this.mostrarInstrucao();

        // Cria o painel branco arredondado que serve de fundo para os slides
        this.graphics = this.add.graphics();
        this.graphics.fillStyle(0xffffff, 1);
        this.graphics.fillRoundedRect(40, 40, 980, 640, 32);

        // Índice do slide atualmente exibido
        this.indiceAtual = 0;

        // Conteúdo de cada slide (UA e Ano-Luz)
        this.listaTextos = [
            '- É A DISTÂNCIA MÉDIA ENTRE A TERRA E O SOL: CERCA DE 150 MILHÕES DE KM\n\n- USADA PARA TORNAR OS CÁLCULOS DENTRO DO SISTEMA SOLAR MAIS PRÁTICOS\n\n- APLICADA PARA MEDIR ÓRBITAS DE PLANETAS, ASTEROIDES E COMETAS.',
            '- DE UA PARA QUILÔMETROS: DISTÂNCIA (KM) = UA X 149.597.870\n\n- DE QUILÔMETROS PARA UA: UA = DISTÂNCIA (KM) / 149.597.870\n\n- EXEMPLO: MARTE NÃO ESTÁ A 227 MILHÕES DE KM DO SOL — ESTÁ A APENAS 1,52 UA',
            '- É A DISTÂNCIA QUE A LUZ PERCORRE EM UM ANO NO VÁCUO\n\n- A LUZ VIAJA A 300.000 KM POR SEGUNDO\n\n- 1 ANO-LUZ = CERCA DE 9,46 TRILHÕES DE QUILÔMETROS\n\n- USADO PARA MEDIR DISTÂNCIAS ALÉM DO SISTEMA SOLAR, ENTRE ESTRELAS E GALÁXIAS',
            '- DISTÂNCIA = VELOCIDADE X TEMPO\n\n- 1 ANO-LUZ = 300.000 KM/S X (365 X 24 X 3600)\n\n- EXEMPLO: A ESTRELA PROXIMA CENTAURI, A MAIS PRÓXIMA DO SOL, ESTÁ A 4,24 ANOS-LUZ DA TERRA — ISSO SIGNIFICA QUE A LUZ QUE VEMOS DELA HOJE SAIU DE LÁ HÁ MAIS DE 4 ANOS'
        ];

        // Título correspondente a cada slide
        this.listaTitulo = [
            'O QUE É A UNIDADE ASTRONÔMICA (UA)?',
            'APLICAÇÃO DA UNIDADE ASTRONÔMICA',
            'O QUE É UM ANO-LUZ?',
            'APLICAÇÃO DE ANO-LUZ'
        ];

        // Cria o objeto de texto para o conteúdo do slide
        this.texto = this.add.text(140, 180, this.listaTextos[this.indiceAtual], {
            fontSize: '38px',
            fill: '#000000',
            align: 'left',
            wordWrap: { width: 800 },
            fontFamily: 'APHONT',
        });

        // Cria o objeto de texto para o título do slide (centralizado)
        this.titulo = this.add.text(530, 110, this.listaTitulo[this.indiceAtual], {
            fontSize: '45px',
            fill: '#000000',
            fontFamily: 'APHONT',
        }).setOrigin(0.5);

        // Botão de avançar (seta direita) — posicionado no canto inferior direito
        this.play  = this.add.image(960, 620, 'direita').setScale(0.12).setInteractive();
        // Botão de voltar (seta esquerda) — posicionado no canto inferior esquerdo
        this.botao = this.add.image(90,  620, 'esquerda').setScale(0.12).setInteractive();

        // Evento: clique na seta direita
        this.play.on('pointerdown', () => {
            if (this.indiceAtual < this.listaTextos.length - 1) {
                // Avança para o próximo slide e atualiza conteúdo + animação
                this.indiceAtual++;
                this.texto.setText(this.listaTextos[this.indiceAtual]);
                this.titulo.setText(this.listaTitulo[this.indiceAtual]);
                this.botao.setVisible(true); // garante que o botão voltar apareça
                this.escreverTextoAnimado();
            } else {
                // Último slide: navega para a próxima cena
                this.scene.start("SistemaSolarModal");
            }
        });

        // Evento: clique na seta esquerda
        this.botao.on('pointerdown', () => {
            if (this.indiceAtual > 0) {
                // Volta para o slide anterior e atualiza conteúdo + animação
                this.indiceAtual--;
                this.texto.setText(this.listaTextos[this.indiceAtual]);
                this.titulo.setText(this.listaTitulo[this.indiceAtual]);
                this.escreverTextoAnimado();
            }
            // Oculta o botão voltar quando retorna ao primeiro slide
            if (this.indiceAtual === 0) {
                this.botao.setVisible(false);
            }
        });

        // Oculta todos os elementos até que o modal de instrução seja fechado
        this.graphics.setVisible(false);
        this.texto.setVisible(false);
        this.play.setVisible(false);
        this.botao.setVisible(false);
        this.titulo.setVisible(false);
    }

    /**
     * Exibe o modal de instrução inicial.
     * Ao confirmar, destrói o modal e revela os slides.
     */
    mostrarInstrucao() {
        const atual = this.instrucaoLousa[this.indicePergunta];
        // Define a ação executada ao fechar o modal
        atual.acao = () => {
            console.log("Indo para o Tutorial...");
            this.modal.destroy();
            // Torna os elementos dos slides visíveis
            this.graphics.setVisible(true);
            this.texto.setVisible(true);
            this.play.setVisible(true);
            this.titulo.setVisible(true);
            this.escreverTextoAnimado(); // inicia animação de digitação no primeiro slide
        };
        this.modal.setPergunta(atual);
        this.modal.show();
    }

    /**
     * Anima o texto do slide atual caractere por caractere,
     * simulando efeito de digitação (typewriter).
     */
    escreverTextoAnimado() {
        // Cancela animação anterior, se existir
        if (this.eventoTexto) {
            this.eventoTexto.remove(false);
        }

        let textoCompleto = this.listaTextos[this.indiceAtual];
        let i = 0;
        this.texto.setText(''); // limpa o texto antes de começar a digitar

        // Adiciona um caractere a cada 25ms até completar o texto
        this.eventoTexto = this.time.addEvent({
            delay: 25,
            repeat: textoCompleto.length - 1,
            callback: () => {
                this.texto.text += textoCompleto[i];
                i++;
            }
        });
    }
}
