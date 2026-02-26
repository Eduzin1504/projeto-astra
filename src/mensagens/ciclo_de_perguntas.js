export function iniciarCicloPerguntas(scene) {
    if (scene.indicePergunta >= scene.perguntas.length) {
        console.log("Todas as perguntas respondidas!");
        scene.time.delayedCall(2000, () => {
            scene.scene.start("ProximaFase");
        });
    }
}