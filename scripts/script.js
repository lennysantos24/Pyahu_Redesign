document.addEventListener("DOMContentLoaded", function () {
    const formLogin = document.getElementById("form-login");
    const formCadastro = document.getElementById("form-cadastro");

    if (formLogin) {
        formLogin.addEventListener("submit", function (event) {
            event.preventDefault();

            const email = document.getElementById("email-login").value.trim();
            const usuarioSalvo = JSON.parse(localStorage.getItem("pyahuUsuario"));

            const sessaoAtual = {
                nome: usuarioSalvo && usuarioSalvo.email === email ? usuarioSalvo.nome : "Explorador",
                email: email,
                logado: true
            };

            localStorage.setItem("pyahuSessao", JSON.stringify(sessaoAtual));
            window.location.href = "./materias.html";
        });
    }

    if (formCadastro) {
        formCadastro.addEventListener("submit", function (event) {
            event.preventDefault();

            const nome = document.getElementById("nome").value.trim();
            const dtNascimento = document.getElementById("dt_nascimento").value;
            const email = document.getElementById("email-cadastro").value.trim();

            const novoUsuario = {
                nome: nome,
                dtNascimento: dtNascimento,
                email: email,
                logado: true
            };

            localStorage.setItem("pyahuUsuario", JSON.stringify(novoUsuario));
            localStorage.setItem("pyahuSessao", JSON.stringify(novoUsuario));
            window.location.href = "./materias.html";
        });
    }
});