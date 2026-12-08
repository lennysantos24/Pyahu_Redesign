//Quiz - Matemática

const RESPOSTA_CORRETA = "4";

document.querySelectorAll('.option-card input[type="radio"]').forEach((radio) => {
    radio.addEventListener('change', () => {
        document.querySelectorAll('.option-card').forEach((card) => {
            card.classList.remove('selected');
        });
        radio.closest('.option-card').classList.add('selected');
    });
});

function verificarResposta() {
    const selecionada = document.querySelector('input[name="resposta"]:checked');
    if (!selecionada) return;

    const modalCorreta = document.getElementById('modalCorreta');
    const modalIncorreta = document.getElementById('modalIncorreta');

    if (selecionada.value === RESPOSTA_CORRETA) {
        modalCorreta.showModal();
    } else {
        modalIncorreta.showModal();
    }
}

function fecharModal(id) {
    const dialog = document.getElementById(id);
    if (dialog) dialog.close();
}

// Quiz - Português
const RESPOSTA_CORRETA_PORTUGUES = "F";

document.querySelectorAll('.option-card input[type="radio"]').forEach((radio) => {
    radio.addEventListener('change', () => {
        document.querySelectorAll('.option-card').forEach((card) => {
            card.classList.remove('selected');
        });
        radio.closest('.option-card')?.classList.add('selected');
    });
});

function verificarRespostaPortugues() {
    const selecionada = document.querySelector('input[name="resposta"]:checked');
    if (!selecionada) return;

    const modalCorreta = document.getElementById('modalCorreta');
    const modalIncorreta = document.getElementById('modalIncorreta');

    if (selecionada.value === RESPOSTA_CORRETA_PORTUGUES) {
        modalCorreta?.showModal();
    } else {
        modalIncorreta?.showModal();
    }
}

function fecharModal(id) {
    const dialog = document.getElementById(id);
    if (dialog) dialog.close();
}

// Quiz - Ciencias

const RESPOSTA_CORRETA_CIENCIAS = "boca";

document.querySelectorAll('.option-card input[type="radio"]').forEach((radio) => {
    radio.addEventListener('change', () => {
        document.querySelectorAll('.option-card').forEach((card) => {
            card.classList.remove('selected');
        });
        radio.closest('.option-card')?.classList.add('selected');
    });
});

function verificarRespostaCiencias() {
    const selecionada = document.querySelector('input[name="resposta"]:checked');
    if (!selecionada) return;

    const modalCorreta = document.getElementById('modalCorreta');
    const modalIncorreta = document.getElementById('modalIncorreta');

    if (selecionada.value === RESPOSTA_CORRETA_CIENCIAS) {
        modalCorreta?.showModal();
    } else {
        modalIncorreta?.showModal();
    }
}

function fecharModal(id) {
    const dialog = document.getElementById(id);
    if (dialog) dialog.close();
}