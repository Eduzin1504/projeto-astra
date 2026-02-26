const perguntas = [
    {
        titulo: "Vamos Praticar!",
        descricao: "Você percorreu uma distância total de 19 trilhões de quilômetros desde a Terra, essa distância equivale a quantos anos-luz?",
        yTitulo: -160, // Sobe mais o título
        yDescricao: -100, // Posiciona a descrição entre título e botões
        yAlternativas: -30, // Início do grid de alternativas
        yBotao: 150, // Empurra o botão Confirmar para o final
        estiloTitulo: {
            fontSize: '60px', // Reduzido de 80px
            color: '#1a1a1a'
        },
        estiloDescricao: {
            fontSize: '35px', // Reduzido de 70px (que causava a sobreposição)
            color: '#444444',
            fontWeight: '600'
        },
        alternativas: [
            "1 ano-luz",
            "2 anos-luz",
            "5 anos-luz",
            "6 anos-luz"
        ],
        correta: 1
    },
    {
        titulo: "Vamos Praticar!",
        descricao: "O James Webb Space Telescope é um telescópio espacial lançado em 2021 com o objetivo de estudar o Universo com mais detalhes.",
        yTitulo: -160, 
        yDescricao: -100, 
        yAlternativas: -30, 
        yBotao: 150, 
        estiloTitulo: {
            fontSize: '60px', 
            color: '#1a1a1a'
        },
        estiloDescricao: {
            fontSize: '35px', 
            color: '#444444',
            fontWeight: '600'
        },
        alternativas: [
            "Observar o interior da Terra para estudar terremotos.",
            "Estudar planetas, estrelas e galáxias, inclusive os mais antigos do Universo.",
            "Monitorar o clima e as nuvens da atmosfera terrestre.",
            "Enviar astronautas para explorar outros planetas."
        ],
        correta: 1
    },
    {
        titulo: "Vamos Praticar!",
        descricao: "Na chamada “linha do tempo cósmica”, os cientistas organizam os principais acontecimentos do Universo desde o seu início. De acordo com a teoria do Big Bang, o que aconteceu primeiro na história do Universo?",
        yTitulo: -160, 
        yDescricao: -100, 
        yAlternativas: -30, 
        yBotao: 150, 
        estiloTitulo: {
            fontSize: '60px', 
            color: '#1a1a1a'
        },
        estiloDescricao: {
            fontSize: '35px', 
            color: '#444444',
            fontWeight: '600'
        },
        alternativas: [
            "A formação do planeta Terra.",
            "O surgimento dos dinossauros.",
            "A grande expansão inicial que deu origem ao Universo.",
            "A formação do Sistema Solar."
        ],
        correta: 2
    }
];

export default perguntas;