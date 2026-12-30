"use strict";
const KEY = "cronomix-v1";
const app = document.getElementById("app");
const audio = new Audio();
let S = null;      // estado de la partida
let preview = "";  // URL del fragmento actual
let load = 0;      // descarta respuestas antiguas

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const stored = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
const forget = () => { try { localStorage.removeItem(KEY); } catch (e) {} };

// Crea elementos sin innerHTML: los nombres de jugador nunca se interpretan como HTML
function el(tag, props = {}, ...kids) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids.filter(k => k !== null && k !== undefined));
  return n;
}
const show = (...n) => { app.replaceChildren(...n.filter(Boolean)); window.scrollTo(0, 0); };
const btn = (text, onclick, cls = "") => el("button", { textContent: text, onclick, className: cls });

// Deezer no permite CORS: se consulta con JSONP
function jsonp(url) {
  return new Promise((resolve, reject) => {
    const cb = "dz" + Math.random().toString(36).slice(2);
    const s = document.createElement("script");
    const done = () => { clearTimeout(t); delete window[cb]; s.remove(); };
    const t = setTimeout(() => { done(); reject(new Error("timeout")); }, 8000);
    window[cb] = d => { done(); resolve(d); };
    s.onerror = () => { done(); reject(new Error("red")); };
    s.src = url + "&output=jsonp&callback=" + cb;
    document.head.append(s);
  });
}
const norm = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

async function findPreview(song) {
  const q = encodeURIComponent(`${song.artist} ${song.title}`);
  const r = await jsonp(`https://api.deezer.com/search?limit=15&q=${q}`);
  const hit = (r.data || []).find(t => t.preview && norm(t.artist.name).includes(norm(song.artist).slice(0, 10)) &&
    !/karaoke|tribute|instrumental|made famous/i.test(t.title + " " + t.album.title));
  return hit ? hit.preview : "";
}

function draw() {
  if (!S.deck.length) S.deck = shuffle(SONGS.map(s => s.id).filter(id => !S.players.some(p => p.line.includes(id))));
  return S.deck.pop();
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const line = p => p.line.map(id => SONGS[id]).sort((a, b) => a.year - b.year);

function home() {
  audio.pause();
  const old = stored();
  const names = el("div", { style: "display:flex;flex-direction:column;gap:8px" });
  const add = () => {
    if (names.children.length < 8) names.append(el("input", { placeholder: "Jugador o equipo " + (names.children.length + 1), maxLength: 20 }));
  };
  add(); add();
  const goal = el("input", { type: "number", min: 3, max: 20, value: 10, inputMode: "numeric" });
  show(
    el("h1", {}, "Crono", el("b", { textContent: "mix" })),
    el("p", { className: "m", textContent: "Escucha, adivina la época y ordena tu línea de tiempo." }),
    old ? btn("Continuar partida", () => { S = old; turnStart(); }, "p") : null,
    names,
    btn("+ Añadir jugador", add),
    el("p", { className: "m", textContent: "Canciones para ganar" }), goal,
    btn("Empezar", () => {
      const list = [...names.children].map((i, n) => i.value.trim() || "Jugador " + (n + 1));
      S = { players: [], deck: shuffle(SONGS.map(s => s.id)), turn: 0, song: null,
            goal: Math.min(20, Math.max(3, Number(goal.value) || 10)) };
      S.players = list.map(name => ({ name, line: [S.deck.pop()] }));
      S.song = draw();
      turnStart();
    }, "p"),
    el("small", { textContent: "Fragmentos de audio: Deezer" })
  );
}

function turnStart() {
  save();
  audio.pause();
  const p = S.players[S.turn];
  show(
    el("p", { className: "m", textContent: "Turno de" }),
    el("h1", { textContent: p.name }),
    el("p", { textContent: "Pásale el móvil." }),
    el("p", { className: "m", textContent: S.players.map(x => `${x.name}: ${x.line.length}`).join(" · ") }),
    btn("Estoy listo", play, "p"),
    btn("Salir al inicio", home)
  );
}

// Busca el audio antes del toque: iOS solo deja sonar dentro de una pulsación
async function prepare(button, status) {
  const mine = ++load;
  preview = "";
  button.disabled = true;
  status.textContent = "Cargando canción…";
  let failed = 0;
  while (failed < 5) {
    let url = "";
    try { url = await findPreview(SONGS[S.song]); }
    catch (e) { if (mine === load) status.textContent = "Sin conexión con Deezer. Pulsa «Otra canción» para reintentar."; return; }
    if (mine !== load) return;
    if (url) {
      preview = url; audio.src = url; audio.load();
      button.disabled = false; status.textContent = "";
      return;
    }
    failed++; S.song = draw(); save();
  }
  status.textContent = "No encuentro audio. Pulsa «Otra canción».";
}

function play() {
  const p = S.players[S.turn], cards = line(p);
  let choice = null;
  const status = el("p", { className: "m" });
  const toggle = btn("▶ Escuchar", () => {
    if (audio.paused) audio.play().catch(() => { status.textContent = "No ha sonado. Pulsa «Otra canción»."; });
    else audio.pause();
  }, "p");
  audio.onplay = () => { toggle.textContent = "❚❚ Pausa"; };
  audio.onpause = () => { toggle.textContent = "▶ Escuchar"; };
  const confirmBtn = btn("Confirmar posición", () => reveal(choice), "p");
  confirmBtn.disabled = true;
  const rows = [];
  for (let i = 0; i <= cards.length; i++) {
    const label = i === 0 ? `Antes de ${cards[0].year}` : i === cards.length ? `Después de ${cards[i - 1].year}`
      : `Entre ${cards[i - 1].year} y ${cards[i].year}`;
    const slot = btn(label, () => {
      choice = i; confirmBtn.disabled = !preview;
      rows.forEach(r => r.classList.remove("sel")); slot.classList.add("sel");
    }, "slot");
    rows.push(slot);
  }
  const children = [];
  rows.forEach((slot, i) => {
    children.push(slot);
    if (cards[i]) children.push(el("div", { className: "card" },
      el("strong", { textContent: cards[i].year }), `${cards[i].title} · ${cards[i].artist}`));
  });
  const other = btn("Otra canción", () => { audio.pause(); S.song = draw(); save(); choice = null; play(); });
  show(el("h2", { textContent: p.name }), toggle, status, el("p", { className: "m", textContent: "¿Dónde va?" }),
    ...children, confirmBtn, other);
  prepare(toggle, status);
}

function reveal(i) {
  audio.pause();
  const p = S.players[S.turn], cards = line(p), song = SONGS[S.song];
  const ok = (i === 0 || cards[i - 1].year <= song.year) && (i === cards.length || song.year <= cards[i].year);
  if (ok) p.line.push(song.id);
  const won = p.line.length >= S.goal;
  if (!won) { S.turn = (S.turn + 1) % S.players.length; S.song = draw(); save(); }
  else forget();
  show(
    el("h2", { className: ok ? "ok" : "no", textContent: ok ? "¡Correcto! Te la quedas" : "Fallaste" }),
    el("div", { className: "year", textContent: song.year }),
    el("h2", { textContent: song.title }),
    el("p", { textContent: song.artist }),
    won ? el("h1", { textContent: `🏆 Gana ${p.name}` }) : null,
    won ? btn("Nueva partida", home, "p") : btn("Siguiente turno", turnStart, "p")
  );
}

home();
