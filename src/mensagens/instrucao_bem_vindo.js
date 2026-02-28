// array que define as informações no modal de boas vindas
const instrucaoBemVindo  = [
    {
        titulo: "SEJA BEM VINDO (A)",
        descricao: "AO NOSSO UNIVERSO!",
        // posição vertical do título em relação ao centro do modal
        yTitulo: -110, 
        // posição vertical do botão
        yBotao: 70,
        // Posição vertical da descrição
        yDescricao: -45, 

        // style do titulo
        estiloTitulo: {
            fontSize: '90px',
            wordWrap: { width: 1100 } // largura máxima para quebra de linha
        },

        // style da descrição
        estiloDescricao: {
            color: '#000000',
            fontSize: '70px',
            lineSpacing: 10 // Separa o texto caso ele quebre linha
        }
    }
];

export default instrucaoBemVindo ;