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
const perguntaspt3 = [
    {
        // aplica o style padrão
        ...stylePadrao,
        titulo: "VAMOS PRATICAR!",
        descricao: "POR QUE AS PLANÍCIES DO NORTE SÃO CONSIDERADAS O MELHOR LUGAR PARA CONSTRUIR UMA BASE HUMANA EM MARTE?",
        // lista com as alternativas exibidas nas cards
        alternativas: [
            "POR TEREM GRANDES RESERVAS DE GELO NA SUPERFÍCIE E TEMPERATURA MAIS AMENA.",
            "POR SEREM RICAS EM CINZAS VULCÂNICAS PRONTAS PARA USO NA CONSTRUÇÃO.",
            "POR ESTAREM PROTEGIDAS DA RADIAÇÃO SOLAR PELAS MONTANHAS AO REDOR.",
            "POR SEREM REGIÕES PLANAS, JOVENS E COM POUCAS CRATERAS, FACILITANDO O POUSO E A CONSTRUÇÃO."
        ],
        correta: [3] // índice da opção correta (letra D)
    },
    {
        ...stylePadrao,
        titulo: "VAMOS PRATICAR!",
        descricao: "O QUE É UMA UNIDADE ASTRONÔMICA (UA) E POR QUE ELA É USADA PELOS CIENTISTAS?",
        alternativas: [
            "É A VELOCIDADE MÁXIMA QUE UMA NAVE ESPACIAL CONSEGUE ATINGIR NO ESPAÇO.",
            "É A DISTÂNCIA ENTRE A TERRA E A LUA, USADA PARA MEDIR ÓRBITAS PRÓXIMAS.",
            "É A DISTÂNCIA MÉDIA ENTRE A TERRA E O SOL, USADA PARA MEDIR DISTÂNCIAS DENTRO DO SISTEMA SOLAR.",
            "É O TAMANHO MÉDIO DE UMA ESTRELA, USADO PARA COMPARAR CORPOS CELESTES."
        ],
        correta: [2] // índice da opção correta (letra C)
    },
    {
        ...stylePadrao,
        // Mantive a fonte um pouco menor aqui para garantir que a pergunta mais longa caiba na tela
        estiloDescricao: { 
            fontSize: '32px',              
            lineSpacing: 15                
        },
        titulo: "VAMOS PRATICAR!",
        descricao: "POR QUE O TELESCÓPIO HUBBLE CONSEGUE CAPTURAR IMAGENS MUITO MAIS NÍTIDAS DO QUE OS TELESCÓPIOS INSTALADOS NA SUPERFÍCIE DA TERRA?",
        alternativas: [
            "PORQUE USA LENTES MAIORES E MAIS POTENTES DO QUE QUALQUER TELESCÓPIO TERRESTRE JÁ CONSTRUÍDO.",
            "PORQUE ESTÁ FORA DA ATMOSFERA TERRESTRE, ELIMINANDO A INTERFERÊNCIA DO AR QUE DISTORCE A LUZ DAS ESTRELAS.",
            "PORQUE ÓRBITA MAIS PERTO DAS ESTRELAS, REDUZINDO A DISTÂNCIA ENTRE O TELESCÓPIO E OS OBJETOS OBSERVADOS.",
            "PORQUE FUNCIONA APENAS COM LUZ INFRAVERMELHA, QUE ATRAVESSA QUALQUER OBSTÁCULO NO ESPAÇO."
        ],
        correta: [1] // índice da opção correta (letra B)
    }
];

export default perguntaspt3;