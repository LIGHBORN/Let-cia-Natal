// Reator e neve desenhados em tempo real.
const Reator = (() => {
  const c = document.getElementById("reator"), x = c.getContext("2d");
  const n = document.getElementById("neve"), y = n.getContext("2d");
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let alvo = .12, nivel = .12, pulso = 0, giro = 0;
  const flocos = Array.from({length: 60}, () => ({x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + .4}));

  function ajustar() {
    const d = devicePixelRatio || 1;
    c.width = c.height = c.clientWidth * d;
    n.width = innerWidth * d; n.height = innerHeight * d;
  }
  function anel(raio, partes, vel, cor, esp, folga) {
    x.strokeStyle = cor; x.lineWidth = esp;
    const passo = Math.PI * 2 / partes;
    for (let i = 0; i < partes; i++) {
      x.beginPath();
      x.arc(0, 0, raio, i * passo + giro * vel, (i + 1 - folga) * passo + giro * vel);
      x.stroke();
    }
  }
  function desenhar() {
    nivel += (alvo - nivel) * .03; pulso *= .94;
    if (!calmo) giro += .004 + nivel * .008;
    const s = c.width, forca = Math.min(1, nivel + pulso);
    x.clearRect(0, 0, s, s);
    x.save(); x.translate(s / 2, s / 2); x.scale(s / 400, s / 400);
    const luz = x.createRadialGradient(0, 0, 0, 0, 0, 190);
    luz.addColorStop(0, `rgba(234,250,255,${forca})`);
    luz.addColorStop(.3, `rgba(79,227,255,${forca * .55})`);
    luz.addColorStop(1, "rgba(79,227,255,0)");
    x.fillStyle = luz; x.fillRect(-200, -200, 400, 400);
    anel(180, 60, .3, "#4fe3ff66", 5, .6);
    anel(158, 3, -.8, "#d4a24c", 3, .12);
    anel(132, 12, .5, `rgba(79,227,255,${.25 + forca * .75})`, 24, .18);
    anel(104, 4, -1.4, "#b3121f", 7, .3);
    anel(78, 36, 1, "#eaf6fa99", 10, .5);
    for (let k = 0; k < 2; k++) {   // núcleo: dois hexágonos cruzados
      x.beginPath();
      for (let i = 0; i <= 6; i++) {
        const a = i * Math.PI / 3 + (k ? -giro : giro);
        x.lineTo(Math.cos(a) * (58 - k * 18), Math.sin(a) * (58 - k * 18));
      }
      x.strokeStyle = k ? "#d4a24c" : "#4fe3ff"; x.lineWidth = 3; x.stroke();
    }
    if (pulso > .02) {
      x.beginPath(); x.arc(0, 0, 195 - pulso * 150, 0, 7);
      x.strokeStyle = `rgba(234,246,250,${pulso})`; x.lineWidth = 2; x.stroke();
    }
    x.restore();
    y.clearRect(0, 0, n.width, n.height);
    y.fillStyle = "#eaf6fa55";
    for (const f of flocos) {
      if (!calmo) f.y = (f.y + f.r * .0005) % 1;
      y.beginPath(); y.arc(f.x * n.width, f.y * n.height, f.r * (devicePixelRatio || 1), 0, 7); y.fill();
    }
    requestAnimationFrame(desenhar);
  }
  addEventListener("resize", ajustar);
  ajustar(); desenhar();
  return { energia(v) { alvo = v; }, pulsar() { pulso = .8; } };
})();
