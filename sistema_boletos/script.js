
const emailValido = "teste@empresa.com";
const senhaValida = "123456";

function fazerLogin() {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const msg = document.getElementById("loginMsg");

    if (email === emailValido && senha === senhaValida) {
        msg.textContent = "";
        document.getElementById("loginScreen").classList.add("hidden");
        document.getElementById("homeScreen").classList.remove("hidden");
    } else {
        msg.textContent = "E-mail ou senha inválidos.";
    }
}

function gerarBoleto() {
    const msg = document.getElementById("boletoMsg");
    const boletoArea = document.getElementById("boletoArea");

    
    const dadosValidos = true;

    if (dadosValidos) {
        msg.style.color = "green";
        msg.textContent = "Boleto gerado com sucesso!";
        boletoArea.classList.remove("hidden");
    } else {
        msg.style.color = "red";
        msg.textContent = "Falha na validação dos dados.";
        boletoArea.classList.add("hidden");
    }
}

function downloadBoleto() {
    alert("Simulação de download do boleto.");
}
