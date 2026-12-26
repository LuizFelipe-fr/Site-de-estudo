// Registro de uso do teste com a comunidade (Atividade Extensionista II).
// Só envia dados de quem aceitou participar na página inicial.
(() => {
    const local = ["localhost", "127.0.0.1"].includes(location.hostname);
    const API = local ? "http://localhost:8787" : "https://site-de-estudo-registro.luizfelipels3012-b80.workers.dev";
    const FORMULARIO = "https://docs.google.com/forms/d/e/1FAIpQLSfq1Wf1dv0R8A8Jg5wq9hBD_blFAQ8eXiYubR3cDWLmwnnHIw/viewform";
    const CHAVE = "participante";

    if (!API) return;

    const pagina = location.pathname.split("/").pop().replace(".html", "") || "index";
    const participante = () => localStorage.getItem(CHAVE);

    window.registrarUso = (evento, dados = {}) => {
        const nome = participante();
        if (!nome) return;
        fetch(`${API}/acesso`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome, evento, pagina, ...dados }),
            keepalive: true
        }).catch(() => {}); // o estudo continua mesmo se o registro falhar
    };

    window.registrarUso("abriu");

    const caixa = document.getElementById("participar");
    if (!caixa) return;

    function mostrarConvite() {
        caixa.innerHTML = `
            <h2>Participe do teste</h2>
            <p>Este site é um trabalho de faculdade. Se você aceitar, guardo seu primeiro nome, as páginas que abriu, o horário e sua pontuação. Uso isso só no relatório entregue à UNINTER e apago tudo em até 90 dias.</p>
            <form>
                <label>Seu primeiro nome
                    <input name="nome" maxlength="30" autocomplete="given-name" required>
                </label>
                <button class="btn btn--primario" type="submit">Aceito participar</button>
            </form>
            <p style="margin-top: 12px">Não quer participar? É só usar o site normalmente, nada é registrado.</p>`;
        caixa.querySelector("form").addEventListener("submit", evento => {
            evento.preventDefault();
            const nome = evento.target.nome.value.trim();
            if (!nome) return;
            localStorage.setItem(CHAVE, nome);
            window.registrarUso("abriu");
            mostrarParticipante();
        });
        caixa.hidden = false;
    }

    function mostrarParticipante() {
        caixa.innerHTML = `
            <h2></h2>
            <p>Faça pelo menos um simulado. ${FORMULARIO ? "Depois, conte o que achou no formulário." : ""}</p>
            <div class="participar__acoes">
                <a class="btn btn--primario" href="simulado-rapido.html">Fazer o simulado rápido</a>
                ${FORMULARIO ? `<a class="btn btn--fantasma" href="${FORMULARIO}" target="_blank" rel="noopener">Dar minha opinião</a>` : ""}
                <button class="btn btn--fantasma" type="button">Parar de participar</button>
            </div>`;
        caixa.querySelector("h2").textContent = `Obrigado por participar, ${participante()}`;
        caixa.querySelector("button").addEventListener("click", () => {
            localStorage.removeItem(CHAVE);
            mostrarConvite();
        });
        caixa.hidden = false;
    }

    if (participante()) mostrarParticipante();
    else mostrarConvite();
})();
