import Modal from '../components/modal.js';

export default function exibirModalParabenizacao(cena) {
    // Instancia o modal com a altura de 300
    const modalConfigurado = new Modal(cena, 800, 300, 640, 500);

    // Configura os textos da missão
    modalConfigurado.setPergunta({
        titulo: "MISSÃO CUMPRIDA!",
        descricao: "EXCELENTE TRABALHO, ASTRONAUTA! OS DADOS DO PROJETO ASTRA FORAM COLETADOS COM SUCESSO.",
        yTitulo: -80,
        yDescricao: 20
    });

    // Mostra o modal e esconde o botão
    modalConfigurado.show();
    modalConfigurado.botaoAcaoGeral.setVisible(false);

    // Retorna o modal
    return modalConfigurado;
}