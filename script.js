const valor1Input = document.getElementById("valor1");
const valor2Input = document.getElementById("valor2");

const resultadoElemento =
  document.getElementById("resultado");

const mensagemElemento =
  document.getElementById("mensagem");

const historicoElemento =
  document.getElementById("historico");

const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

function converterParaNumero(valor) {
  if (typeof valor !== "string") {
    return NaN;
  }

  const texto = valor
    .trim()
    .replace(/\s/g, "");

  if (!texto) {
    return NaN;
  }

  /*
    Converte:
    10,50 para 10.50
    1.500,75 para 1500.75
  */
  const normalizado = texto
    .replace(/\./g, "")
    .replace(",", ".");

  return Number(normalizado);
}

function validarValores() {
  const valor1 =
    converterParaNumero(valor1Input.value);

  const valor2 =
    converterParaNumero(valor2Input.value);

  const erroValor1 =
    document.getElementById("erroValor1");

  const erroValor2 =
    document.getElementById("erroValor2");

  if (Number.isFinite(valor1)) {
    erroValor1.textContent = "";
  } else {
    erroValor1.textContent =
      "Digite um valor monetário válido.";
  }

  if (Number.isFinite(valor2)) {
    erroValor2.textContent = "";
  } else {
    erroValor2.textContent =
      "Digite um valor monetário válido.";
  }

  return {
    valido:
      Number.isFinite(valor1) &&
      Number.isFinite(valor2),

    valor1,
    valor2
  };
}

function adicionarAoHistorico(
  valor1,
  simbolo,
  valor2,
  resultado
) {
  const itemVazio =
    historicoElemento.querySelector(".empty");

  if (itemVazio) {
    itemVazio.remove();
  }

  const item = document.createElement("li");

  item.textContent =
    `${formatadorMoeda.format(valor1)} ` +
    `${simbolo} ` +
    `${formatadorMoeda.format(valor2)} = ` +
    `${formatadorMoeda.format(resultado)}`;

  historicoElemento.prepend(item);
}

function calcular(operacao) {
  mensagemElemento.textContent = "";

  const {
    valido,
    valor1,
    valor2
  } = validarValores();

  if (!valido) {
    resultadoElemento.textContent =
      formatadorMoeda.format(0);

    return;
  }

  let resultado;
  let simbolo;

  switch (operacao) {
    case "soma":
      resultado = valor1 + valor2;
      simbolo = "+";
      break;

    case "subtracao":
      resultado = valor1 - valor2;
      simbolo = "−";
      break;

    case "multiplicacao":
      resultado = valor1 * valor2;
      simbolo = "×";
      break;

    case "divisao":
      if (valor2 === 0) {
        resultadoElemento.textContent =
          formatadorMoeda.format(0);

        mensagemElemento.textContent =
          "Não é possível dividir por zero.";

        return;
      }

      resultado = valor1 / valor2;
      simbolo = "÷";
      break;

    default:
      mensagemElemento.textContent =
        "Operação inválida.";

      return;
  }

  resultado =
    Math.round(
      (resultado + Number.EPSILON) * 100
    ) / 100;

  resultadoElemento.textContent =
    formatadorMoeda.format(resultado);

  adicionarAoHistorico(
    valor1,
    simbolo,
    valor2,
    resultado
  );
}

const botoesOperacoes =
  document.querySelectorAll("[data-operation]");

botoesOperacoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    calcular(botao.dataset.operation);
  });
});

document
  .getElementById("limpar")
  .addEventListener("click", () => {

    valor1Input.value = "";
    valor2Input.value = "";

    resultadoElemento.textContent =
      formatadorMoeda.format(0);

    mensagemElemento.textContent = "";

    document.getElementById(
      "erroValor1"
    ).textContent = "";

    document.getElementById(
      "erroValor2"
    ).textContent = "";

    valor1Input.focus();
  });

document
  .getElementById("limparHistorico")
  .addEventListener("click", () => {

    historicoElemento.innerHTML = `
      <li class="empty">
        Nenhuma operação realizada.
      </li>
    `;
  });