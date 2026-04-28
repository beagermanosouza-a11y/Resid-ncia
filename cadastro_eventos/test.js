// mostrar primeira etapa
document.getElementById("etapa1").style.display = "block";
const etapas = document.querySelectorAll(".etapa");

// ================= VALIDAÇÃO ETAPAS =================
function validarEtapa(numeroEtapa) {
  const etapaAtual = document.getElementById("etapa" + numeroEtapa);
  const campos = etapaAtual.querySelectorAll("input, select, textarea");

  for (let campo of campos) {
    if (!campo.checkValidity()) {
      campo.reportValidity();
      return false;
    }
  }
  return true;
}

function proximaEtapa(numero) {
  const etapaAtualNumero = numero - 1;
  if (!validarEtapa(etapaAtualNumero)) return;

  etapas.forEach(e => e.style.display = "none");
  document.getElementById("etapa" + numero).style.display = "block";
}

function voltarEtapa(numero) {
  etapas.forEach(e => e.style.display = "none");
  document.getElementById("etapa" + numero).style.display = "block";
}


// ================= PREÇO + PROMOÇÃO SOMENTE SE FOR PAGO =================
const radioPago = document.getElementById("butP");
const radioGratis = document.getElementById("butG");
const campoPreco = document.getElementById("preco");
const labelPreco = document.querySelector("label[for='preco']");
const campoPromo = document.getElementById("promocao");
const labelPromo = document.getElementById("labelPromo");

campoPreco.style.display = "none";
labelPreco.style.display = "none";
campoPromo.style.display = "none";
labelPromo.style.display = "none";

radioPago.onchange = () => {
  campoPreco.style.display = "block";
  labelPreco.style.display = "block";
  campoPromo.style.display = "block";
  labelPromo.style.display = "block";
};

radioGratis.onchange = () => {
  campoPreco.style.display = "none";
  labelPreco.style.display = "none";
  campoPromo.style.display = "none";
  labelPromo.style.display = "none";
  campoPreco.value = "";
  campoPromo.value = "";
};


// ================= BLOQUEAR DATAS NO PASSADO =================
const hoje = new Date().toISOString().split("T")[0];
document.querySelector("input[name='data_inicio']").min = hoje;
document.querySelector("input[name='data_fim']").min = hoje;


// ================= BUSCAR CEP (ViaCEP) =================
document.getElementById("cep").addEventListener("blur", () => {

  let cep = document.getElementById("cep").value.replace(/\D/g, '');

  if (cep.length !== 8) { alert("CEP inválido"); return; }

  fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(r => r.json())
    .then(dados => {
      if (dados.erro) { alert("CEP não encontrado"); return; }

      rua.value = dados.logradouro;
      bairro.value = dados.bairro;
      cidade.value = dados.localidade;
      uf.value = dados.uf;

    })
    .catch(() => alert("Erro ao buscar CEP"));

});