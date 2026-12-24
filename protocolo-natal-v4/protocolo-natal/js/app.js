// Controla as telas e as interações.
const $ = id => document.getElementById(id);
const espera = ms => new Promise(r => setTimeout(r, ms));
let erros = 0;
$("saudacao").textContent = CONFIG.saudacao;

function mostrar(id, estado) {
  document.querySelectorAll(".tela").forEach(t => t.classList.toggle("ativa", t.id === id));
  $("estado").textContent = estado;
  document.body.dataset.tela = id;
}
function energia(p) {
  $("energia").textContent = p + "%";
  $("progresso").style.width = p + "%";
  Reator.energia(Math.max(.12, p / 100));
}
$("iniciar").onclick = async () => {
  Som.tocar(120, .8, 700); Reator.pulsar();
  $("log").textContent = "";
  mostrar("boot", "Inicializando");
  const total = CONFIG.diagnosticos.length;
  for (let i = 0; i < total; i++) {
    const li = document.createElement("li");
    $("log").append(li);
    for (const letra of CONFIG.diagnosticos[i]) { li.textContent += letra; await espera(22); }
    energia(Math.round((i + 1) / total * 100));
    Som.tocar(500 + i * 90);
    await espera(350);
  }
  Reator.pulsar(); await espera(700); energia(0);
  mostrar("auth", "Aguardando identificação");
};
function autenticar() {
  const ok = $("senha").value.trim().toLowerCase() === CONFIG.senha.toLowerCase();
  Reator.pulsar();
  if (ok) { Som.tocar(440, .5, 1320); Missoes.continuar(); }
  else {
    Som.tocar(180, .3, 90);
    $("retorno").textContent = ++erros > 1 ? CONFIG.dica : "Senha não reconhecida. Tente novamente.";
  }
}
$("entrar").onclick = autenticar;
$("senha").onkeydown = e => { if (e.key === "Enter") autenticar(); };
$("reiniciar").onclick = () => {
  erros = 0; $("senha").value = $("retorno").textContent = "";
  Missoes.zerar(); energia(0); mostrar("inicio", "Sistema em espera");
};
$("som").onclick = e => {
  const on = Som.alternar();
  e.target.textContent = on ? "Som ligado" : "Som desligado";
  e.target.setAttribute("aria-pressed", on);
};
const tocarReator = () => { Reator.pulsar(); Som.tocar(300, .25, 900); };
$("reator").onclick = tocarReator;
$("reator").onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tocarReator(); } };
addEventListener("pointermove", e => {   // efeito holográfico de profundidade
  const px = e.clientX / innerWidth - .5, py = e.clientY / innerHeight - .5;
  document.querySelector(".palco").style.transform = `perspective(700px) rotateY(${px * 18}deg) rotateX(${-py * 18}deg)`;
});
