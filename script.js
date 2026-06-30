// ABRIR E FECHAR MENU
const menuMobile = document.querySelector(".menu-mobile");
const menu = document.querySelector("#menu");
const links = document.querySelectorAll("#menu a");

menuMobile.addEventListener("click", () => {
    menu.classList.toggle("ativo");
});

links.forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("ativo");
    });
});

// FORMULÁRIO
const formulario = document.querySelector("#formulario");
const status = document.querySelector("#status-envio");

formulario.addEventListener("submit", function(event){
    event.preventDefault();

    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const mensagem = document.querySelector("#mensagem").value.trim();

    if(nome === "" || email === "" || mensagem === ""){
        status.textContent = "Preencha todos os campos.";
        status.style.color = "#FF0055";
        return;
    }

    status.textContent = "Mensagem enviada com sucesso!";
    status.style.color = "#4CAF50";
    formulario.reset();
});
