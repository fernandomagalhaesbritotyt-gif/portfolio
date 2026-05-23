/* =====================================================
   FILTRO DE PROJETOS
===================================================== */
const botoes  = document.querySelectorAll('.filtro-btn');
const projetos = document.querySelectorAll('.card-projeto');

botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        botoes.forEach(btn => btn.classList.remove('active'));
        botao.classList.add('active');

        const filtro = botao.getAttribute('data-filter');

        projetos.forEach(projeto => {
            projeto.style.display =
                (filtro === "todos" || projeto.getAttribute('data-category') === filtro)
                ? "flex" : "none";
        });
    });
});


/* =====================================================
   FORMULÁRIO DE CONTATO — Envia via WhatsApp
===================================================== */
const formContato = document.getElementById("form-contato");

if (formContato) {
    formContato.addEventListener("submit", function (e) {
        e.preventDefault();

        const nome     = document.getElementById("nome").value.trim();
        const email    = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        if (!nome || !email || !mensagem) return;

        const texto  = `Olá, meu nome é ${nome}%0AEmail: ${email}%0A${mensagem}`;
        const numero = "5511912842456";

        window.open(`https://wa.me/${numero}?text=${texto}`, "_blank");
    });
}


/* =====================================================
   BOTÃO VOLTAR AO TOPO
===================================================== */
const btnTopo = document.getElementById("btn-topo");

if (btnTopo) {
    btnTopo.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


/* =====================================================
   TOGGLE DE TEMA (CLARO / ESCURO)
===================================================== */
const themeToggle = document.getElementById('theme-toggle');

if (localStorage.getItem('tema') === 'light') {
    document.body.classList.add('light');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    themeToggle.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('tema', isLight ? 'light' : 'dark');
});


/* =====================================================
   MENU MOBILE — Hamburguer
===================================================== */
const menuToggle = document.getElementById('menu-toggle');
const nav        = document.getElementById('nav');

if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    // Fecha ao clicar em qualquer link
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => nav.classList.remove('open'));
    });
}


/* =====================================================
   LINK ATIVO NA NAV — Destaca o link da seção visível
   usando IntersectionObserver
===================================================== */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav a');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + entry.target.id) {
                    link.classList.add('active');
                }
            });
        }
    });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));


/* =====================================================
   TOGGLE DE IDIOMA (PT / EN)
   Traduz todos os elementos que têm data-pt e data-en.
   Também troca placeholders dos inputs.
   Salva preferência no localStorage.
===================================================== */
const langToggle = document.getElementById('lang-toggle');
let currentLang  = localStorage.getItem('lang') || 'pt';

// Aplica o idioma salvo ao carregar
applyLang(currentLang);

langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'pt' ? 'en' : 'pt';
    applyLang(currentLang);
    localStorage.setItem('lang', currentLang);
});

function applyLang(lang) {
    // Atualiza o texto do botão
    langToggle.textContent = lang === 'pt' ? 'EN' : 'PT';

    // Troca o lang do html para acessibilidade
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

    // Traduz todos os elementos com data-pt / data-en
    document.querySelectorAll('[data-pt][data-en]').forEach(el => {
        const val = el.getAttribute('data-' + lang);
        if (val) el.textContent = val;
    });

    // Troca placeholders dos inputs e textarea
    document.querySelectorAll('[data-pt-placeholder]').forEach(el => {
        const ph = el.getAttribute('data-' + lang + '-placeholder');
        if (ph) el.placeholder = ph;
    });

    // Troca o title da página
    document.title = lang === 'pt'
        ? 'Portfolio | Fernando'
        : 'Portfolio | Fernando Magalhães';
}