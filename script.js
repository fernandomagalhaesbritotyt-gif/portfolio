// Seleciona todos os botões de filtro e todos os projetos
const botoes = document.querySelectorAll('.filtro-btn');
const projetos = document.querySelectorAll('.card-projeto');

// Função para filtrar os projetos
botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        // Remove a classe "active" de todos os botões e adiciona no clicado
        botoes.forEach(btn => btn.classList.remove('active'));
        botao.classList.add('active');

        const filtro = botao.getAttribute('data-filter');

        // Mostra ou esconde os projetos com base no filtro
        projetos.forEach(projeto => {
            if (filtro === "todos" || projeto.getAttribute('data-category') === filtro) {
                projeto.style.display = "block";
            } else {
                projeto.style.display = "none";
            }
        });
    });
});

const formContato = document.getElementById("form-contato");

if (formContato) {
    formContato.addEventListener("submit", function (e) {
        e.preventDefault();

        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const mensagem = document.getElementById("mensagem").value;

        const texto = `Olá, meu nome é ${nome}%0AEmail: ${email}%0A${mensagem}`;

        const numero = "5511999999999"; // COLOCA SEU NÚMERO AQUI

        window.open(`https://wa.me/${numero}?text=${texto}`, "_blank");
    });
}

const btnTopo = document.getElementById("btn-topo");

if (btnTopo) {
    btnTopo.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}