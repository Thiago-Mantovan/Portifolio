const hoje = new Date();
const nascimento = new Date(2008, 1, 11); // 11/02/2008

let idade = hoje.getFullYear() - nascimento.getFullYear();
const mesAtual = hoje.getMonth();
const diaAtual = hoje.getDate();

if (
  mesAtual < nascimento.getMonth() ||
  (mesAtual === nascimento.getMonth() && diaAtual < nascimento.getDate())
) {
  idade--;
}

document.getElementById("idade").textContent = idade + " anos";
