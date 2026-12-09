const RESPOSTAS_CORRETAS = {
    matematica: "4",
    portugues: "F",
    ciencias: "boca"
};

document.querySelectorAll('.option-card input[type="radio"]').forEach((radio) => {
    radio.addEventListener('change', () => {
        document.querySelectorAll('.option-card').forEach((card) => {
            card.classList.remove('selected');
        });

        radio.closest('.option-card')?.classList.add('selected');
    });
});

function verificarResposta(materia = 'matematica') {
    const selecionada = document.querySelector('input[name="resposta"]:checked');
    if (!selecionada) return;

    const respostaCorreta = RESPOSTAS_CORRETAS[materia];
    if (!respostaCorreta) {
        throw new Error(`Matéria de quiz desconhecida: ${materia}`);
    }

    const idModal = selecionada.value === respostaCorreta ? 'modalCorreta' : 'modalIncorreta';
    const dialog = document.getElementById(idModal);
    if (!dialog) {
        throw new Error(`Modal não encontrado: ${idModal}`);
    }

    dialog.showModal();
}

function verificarRespostaPortugues() {
    verificarResposta('portugues');
}

function verificarRespostaCiencias() {
    verificarResposta('ciencias');
}

function fecharModal(id) {
    const dialog = document.getElementById(id);
    if (!dialog) {
        throw new Error(`Modal não encontrado: ${id}`);
    }

    dialog.close();
}

[['form-login', '/materias.html'], ['form-cadastro', '/materias.html']].forEach(([id, destino]) => {
    const form = document.getElementById(id);
    form?.addEventListener('submit', (event) => {
        event.preventDefault();
        window.location.href = destino;
    });
});