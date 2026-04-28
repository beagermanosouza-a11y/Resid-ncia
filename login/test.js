const telaLogin = document.getElementById("telaLogin");
const telaCadastro = document.getElementById("telaCadastro");
const telaRecuperar = document.getElementById("telaRecuperar");
const pf = document.getElementById("pf");
const empresa = document.getElementById("empresa");
const etapaEmail = document.getElementById("etapaEmail");
const etapaCodigo = document.getElementById("etapaCodigo");
const etapaNovaSenha = document.getElementById("etapaNovaSenha");

function abrirCadastro(){telaLogin.style.display="none";telaCadastro.style.display="block";}
function abrirRecuperacao(){telaLogin.style.display="none";telaRecuperar.style.display="block";}
function voltarLogin(){telaLogin.style.display="block";telaCadastro.style.display="none";telaRecuperar.style.display="none";}
function mostrarPF(){pf.style.display="block";empresa.style.display="none";}
function mostrarEmpresa(){pf.style.display="none";empresa.style.display="block";}
function irParaCodigo(){etapaEmail.style.display="none";etapaCodigo.style.display="block";}
function irParaNovaSenha(){etapaCodigo.style.display="none";etapaNovaSenha.style.display="block";}

function vazio(v){return !v || v.trim()===""}

function validarCadastro(){
  const tipo = document.querySelector('input[name="tipoConta"]:checked');
  if(!tipo) return alert("Escolha o tipo de conta.");

  if(pf.style.display==="block"){
    if([cpf_pf,nome_pf,data_pf,email_pf,senha_pf,senha2_pf].some(i=>vazio(i.value)))
      return alert("Preencha todos os dados pessoais.");
    if(senha_pf.value!==senha2_pf.value) return alert("Senhas diferentes.");
  }

  if(empresa.style.display==="block"){
    if([cnpj_emp,nome_emp,tel_emp,cpf_rep,email_rep,nome_rep,data_rep,senha_emp,senha2_emp].some(i=>vazio(i.value)))
      return alert("Preencha todos os dados da empresa.");
    if(senha_emp.value!==senha2_emp.value) return alert("Senhas diferentes.");
  }

  alert("Cadastro realizado!");
  voltarLogin();
}

function validarRecuperacao(){
  if(vazio(rec_senha1.value)||vazio(rec_senha2.value))
    return alert("Preencha a nova senha.");
  if(rec_senha1.value!==rec_senha2.value)
    return alert("Senhas diferentes.");
  alert("Senha redefinida!");
  voltarLogin();
}