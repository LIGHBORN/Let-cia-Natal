// PERSONALIZE AQUI. Mantenha as aspas e as vírgulas.
const CONFIG = {
  saudacao: "Meu amor, há um sistema esperando por você.",
  senha: "natal",
  dica: "Dica: a data que estamos comemorando.",
  diagnosticos: [
    "Ligando núcleo de energia",
    "Calibrando hologramas",
    "Verificando espírito natalino",
    "Procurando a pessoa mais especial",
    "Pessoa localizada",
    "Autenticação exigida"
  ],

  // MISSÃO 1: "correta" é o número da alternativa certa (1, 2 ou 3).
  perguntas: [
    { pergunta: "Onde foi nosso primeiro encontro?",
      opcoes: ["No cinema", "Numa cafeteria", "No parque"], correta: 2,
      acerto: "Memória confirmada. Eu nunca esqueci.", erro: "Quase. Pense no começo de tudo." },
    { pergunta: "Qual é o nosso programa favorito juntos?",
      opcoes: ["Maratonar séries", "Cozinhar", "Viajar"], correta: 1,
      acerto: "Isso! Com você, até repetir episódio é bom.", erro: "Também é bom, mas não é o campeão." },
    { pergunta: "O que eu mais amo em você?",
      opcoes: ["Seu sorriso", "Seu jeito", "Tudo"], correta: 3,
      acerto: "Resposta exata: absolutamente tudo.", erro: "Só isso? É muito mais." }
  ],

  // MISSÃO 2
  recompensa: "Você encontrou meu coração. Ele já era seu.",

  // MISSÃO 3
  senhaFinal: "para sempre",
  dicaFinal: "Dica: por quanto tempo quero ficar com você?"
};
