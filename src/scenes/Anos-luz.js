//Importa o tamanho da fonte a ser escolhida
import config from '../global/config.js';
// Importa o array de instruções exibidas na lousa (modal introdutório)
import instrucaoLousa from '../mensagens/instrucao_lousa.js';
// Importa o componente de modal reutilizável
import Modal from '../components/modal.js';
// Importa o componente de slide reutilizável
import Slide from '../components/slide.js';
 
/**
 * Cena AnosLuz — apresenta conteúdo educativo sobre
 * Unidade Astronômica (UA) e Ano-Luz em formato de slides.
 */
export default class AnosLuz extends Phaser.Scene {
    constructor() {
        super({ key: 'AnosLuz' });
    }
 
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

        this.cientista = this.add.image(1175, 700, 'cientista').setScale(1.1).setDepth(11);

        // Cria o slide com os textos e títulos de cada etapa
        this.slide = new Slide(
            this, 40, 60, 1180, 600, 32,
            [
                '\n\n\n- É A DISTÂNCIA MÉDIA ENTRE A TERRA E O SOL: CERCA DE 150 MILHÕES DE KM',
                '\n\n\n- USADA PARA TORNAR OS CÁLCULOS DENTRO DO SISTEMA SOLAR MAIS PRÁTICOS',
                '\n\n\n- APLICADA PARA MEDIR ÓRBITAS DE PLANETAS, ASTEROIDES E COMETAS.',
                '\n\n\n- DE UA PARA QUILÔMETROS: DISTÂNCIA (KM) = UA X 149.597.870',
                '\n\n\n- DE QUILÔMETROS PARA UA: UA = DISTÂNCIA (KM) / 149.597.870',
                '\n\n\n- EXEMPLO: MARTE NÃO ESTÁ A 227 MILHÕES DE KM DO SOL — ESTÁ A APENAS 1,52 UA',
                '\n\n\n- É A DISTÂNCIA QUE A LUZ PERCORRE EM UM ANO NO VÁCUO',
                '\n\n\n- A LUZ VIAJA A 300.000 KM POR SEGUNDO',
                '\n\n\n- 1 ANO-LUZ = CERCA DE 9,46 TRILHÕES DE QUILÔMETROS',
                '\n\n\n- USADO PARA MEDIR DISTÂNCIAS ALÉM DO SISTEMA SOLAR, ENTRE ESTRELAS E GALÁXIAS',
                '\n\n\n- DISTÂNCIA = VELOCIDADE X TEMPO',
                '\n\n\n- 1 ANO-LUZ = 300.000 KM/S X (365 X 24 X 3600)',
                '\n\n\n- EXEMPLO: A ESTRELA PROXIMA CENTAURI, A MAIS PRÓXIMA DO SOL, ESTÁ A 4,24 ANOS-LUZ DA TERRA — ISSO SIGNIFICA QUE A LUZ QUE VEMOS DELA HOJE SAIU DE LÁ HÁ MAIS DE 4 ANOS'
            ],
            [
                'O QUE É A UNIDADE ASTRONÔMICA (UA)?',
                'O QUE É A UNIDADE ASTRONÔMICA (UA)?',
                'O QUE É A UNIDADE ASTRONÔMICA (UA)?',
                'APLICAÇÃO DA UNIDADE ASTRONÔMICA',
                'APLICAÇÃO DA UNIDADE ASTRONÔMICA',
                'APLICAÇÃO DA UNIDADE ASTRONÔMICA',
                'O QUE É UM ANO-LUZ?',
                'O QUE É UM ANO-LUZ?',
                'O QUE É UM ANO-LUZ?',
                'O QUE É UM ANO-LUZ?',
                'APLICAÇÃO DE ANO-LUZ',
                'APLICAÇÃO DE ANO-LUZ',
                'APLICAÇÃO DE ANO-LUZ',
            ],
            140, 180, 800, 630, 180, 960, 620, 90, 'SistemaSolarModal'
        );
 
        // Adiciona o modal de instrução
        this.modal = new Modal(this, 640, 360, 2, 2);
 
        // Variável com as mensagens importadas
        this.instrucaoLousa = instrucaoLousa;
 
        // Índice para o modal
        this.indicePergunta = 0;
 
        // Exibe o modal de instrução inicial
        this.mostrarInstrucao();

        this.events.on('atualizarFonte', () => {
            if (this.slide) {
                this.slide.atualizarTamanho();
            }
        });
    }
 
    // Função de mostrar a instrução
    mostrarInstrucao() {
        // Declaração das mensagens importadas
        const atual = this.instrucaoLousa[this.indicePergunta];
        
        // recalcula o fontSize com o valor atual do config
        atual.estiloTitulo.fontSize = `${Math.round(90 * config.fonteEscolhida)}px`;
        atual.estiloTitulo.wordWrap = { width: Math.round(1100 * config.fonteEscolhida)};

        // Quando o botão de continuar for acionado ele vai:
        atual.acao = () => {
            // Destruir o modal
            this.modal.destroy();
            // Tornar o slide visível
            this.slide.visivel(true);
        };
 
        // Configuração do botão e exibição do modal
        this.modal.setPergunta(atual);
        this.modal.show();
    }
}