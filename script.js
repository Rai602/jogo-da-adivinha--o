// Gerar número aleatório entre 1 e 100
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Definir número máximo de tentativas
let maxTentativas = 10;
let tentativasRestantes = maxTentativas;

// Elementos da página
const inputPalpite = document.getElementById("palpite");
const botaoChutar = document.getElementById("botaoChutar");
const mensagem = document.getElementById("mensagem");
const tentativas = document.getElementById("tentativas");

// Mostrar tentativas iniciais
tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

botaoChutar.addEventListener("click", function () {
    let palpite = Number(inputPalpite.value);

    // Validação do palpite
    if (palpite < 1 || palpite > 100 || isNaN(palpite)) {
        mensagem.textContent = "Digite um número válido entre 1 e 100!";
        return;
    }

    // Comparação do palpite com o número secreto
    if (palpite === numeroSecreto) {
        mensagem.textContent = "🎉 Você acertou!";
        botaoChutar.disabled = true;
    } else {
        tentativasRestantes--;

        if (palpite < numeroSecreto) {
            mensagem.textContent = "O número secreto é maior.";
        } else {
            mensagem.textContent = "O número secreto é menor.";
        }

        tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

        // Verificar se acabou as tentativas
        if (tentativasRestantes === 0) {
            mensagem.textContent = `😢 Você perdeu! O número secreto era ${numeroSecreto}.`;
            botaoChutar.disabled = true;
        }
    }

    // Limpar o campo de input
    inputPalpite.value = "";
    inputPalpite.focus();
});
