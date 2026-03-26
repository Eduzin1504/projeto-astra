// define o estilo e posicionamento padrão
const stylePadrao = {
    yTitulo: -230, // Posição vertical do título
    yDescricao: -140, // Posição vertical da descrição

    // Posição vertical onde as alternativas começam a ser renderizadas
    yAlternativas: -10,

    // Posição vertical do botão
    yBotao: 200,

    // style do titulo
    estiloTitulo: {
        fontSize: '80px',
        color: '#1a1a1a'
    },

    // style da descrição
    estiloDescricao: {
        fontSize: '45px',
        color: '#151515',
        fontWeight: '700',
        lineSpacing: 15 // espaçamento entre as linhas do parágrafo
    }
};

// array que contém todas as perguntas
const perguntas = [
    {
        // aplica o style padrão
        ...stylePadrao,
        titulo: "VAMOS PRATICAR!",
        descricao: "VOCÊ PERCORREU UMA DISTÂNCIA TOTAL DE 19 TRILHÕES DE QUILÔMETROS DESDE A TERRA, ESSA DISTÂNCIA A QUANTAS ANOS-LUZ?",
        // lista com as alternativas exibidas nas cards
        alternativas: [
            "1 ANO-LUZ",
            "2 ANOS-LUZ",
            "5 ANOS-LUZ",
            "6 ANOS-LUZ"
        ],
        correta: [1] // indice da opção correta
    },
    {
        ...stylePadrao,
        titulo: "VAMOS PRATICAR!",
        descricao: "O JAMES WEBB SPACE TELESCOPE É UM TELESCÓPIO ESPACIAL LANÇADO EM 2021 COM O OBJETIVO DE ESTUDAR O UNIVERSO COM MAIS DETALHES.",
        alternativas: [
            "OBSERVAR O INTERIOR DA TERRA PARA ESTUDAR TERREMOTOS.",
            "ESTUDAR PLANETAS, ESTRELAS E GALÁXIAS, INCLUSIVE OS MAIS ANTIGOS DO UNIVERSO.",
            "MONITORAR O CLIMA E AS NUVENS DA ATMOSFERA TERRESTRE.",
            "ENVIAR ASTRONAUTAS PARA EXPLORAR OUTROS PLANETAS."
        ],
        correta: [1]
    },
    {
        ...stylePadrao,
        estiloDescricao: { 
            fontSize: '32px',              
            lineSpacing: 15                
        },
        titulo: "VAMOS PRATICAR!",
        descricao: "NA CHAMADA “LINHA DO TEMPO CÓSMICA”, OS CIENTISTAS ORGANIZAM OS PRINCIPAIS ACONTECIMENTOS DO UNIVERSO DESDE O SEU INÍCIO. DE ACORDO COM A TEORIA DO BIG BANG, O QUE ACONTECEU PRIMEIRO NA HISTÓRIA DO UNIVERSO?",
        alternativas: [
            "A FORMAÇÃO DO PLANETA TERRA.",
            "O SURGIMENTO DOS DINOSSAUROS.",
            "A GRANDE EXPANSÃO INICIAL QUE DEU ORIGEM AO UNIVERSO.",
            "A FORMAÇÃO DO SISTEMA SOLAR."
        ],
        correta: [2]
    }
];

export default perguntas;