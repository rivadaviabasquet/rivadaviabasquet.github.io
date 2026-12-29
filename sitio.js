{
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

// Hileras de viñedo en perspectiva
let vid = "";
for (let i = -16; i <= 16; i++) {
  const a = 720 + i * 46, b = 720 + i * 150;
  vid += `<path fill="${i % 2 ? "#0a56c4" : "#014bb8"}" d="M${a - 5} 256L${a + 7} 256L${b + 38} 420L${b - 30} 420Z"/><path fill="#ff8200" d="M${a - 5} 256L${a} 256L${b - 4} 420L${b - 30} 420Z"/>`;
}
$("vid").innerHTML = vid;

// Partidos: "-03:00" es la hora de Mendoza; se ocultan tres horas después de empezar
const zona = { timeZone: "America/Argentina/Mendoza" };
const f = (p, o) => new Intl.DateTimeFormat("es-AR", { ...zona, ...o }).format(p.inicio);
const juegos = DATOS.partidos
  .map(p => ({ ...p, inicio: new Date(`${p.fecha}T${p.hora}:00-03:00`) }))
  .filter(p => +p.inicio + 3 * 36e5 > Date.now()).sort((a, b) => a.inicio - b.inicio);
const lugar = p => p.local ? "Local, en el Brozovix" : "Visitante";
$("lista-partidos").innerHTML = juegos.length ? juegos.map((p, i) => i ?
  `<div class="fila"><span>${f(p, { weekday: "short", day: "numeric", month: "short" })}</span><b>${esc(p.rival)}</b><span>${p.hora} h, ${p.local ? "local" : "visitante"}</span></div>` :
  `<div class="proximo"><time datetime="${esc(p.fecha)}">${f(p, { day: "numeric" })}/${f(p, { month: "numeric" })}</time><div><h3>${p.local ? "Rivadavia vs. " + esc(p.rival) : esc(p.rival) + " vs. Rivadavia"}</h3><p>${f(p, { weekday: "long" })}, ${esc(p.hora)} h</p></div><b class="cond">${lugar(p)}</b></div>`
).join("") : `<p>La Superliga 2026 ya terminó. Los próximos partidos van a aparecer acá.${DATOS.instagram ? ` Las novedades salen en <a href="https://www.instagram.com/${encodeURIComponent(DATOS.instagram)}/">Instagram</a>.` : ""}</p>`;
if (!juegos.length) { const b = document.querySelector(".boton.claro"); b.href = "#club"; b.textContent = "Conocé el club"; }
$("nota-partidos").hidden = !DATOS.partidosDeEjemplo || !juegos.length;

const [ultimo, ...anteriores] = DATOS.ultimos;
const cancha = p => p.local ? "local" : "visitante";
const marcador = p => {
  const gano = p.nosotros === undefined ? p.gano : p.nosotros > p.ellos;
  return `${gano ? "Ganó" : "Perdió"}${p.nosotros === undefined ? "" : ` ${esc(p.nosotros)}-${esc(p.ellos)}`}`;
};
$("texto-ultimo").textContent = `Superliga de Mendoza, ${ultimo.torneo}. ${ultimo.instancia}, de ${cancha(ultimo)}.`;
$("tablero").setAttribute("aria-label", `Rivadavia ${ultimo.nosotros}, ${ultimo.rival} ${ultimo.ellos}`);
$("tablero").innerHTML = [["Rivadavia", ultimo.nosotros], [ultimo.rival, ultimo.ellos]].map(([n, p]) => `<div><span>${esc(n)}</span><strong>${esc(p ?? "–")}</strong></div>`).join("");
$("resultados").innerHTML = anteriores.map(p => `<div class="fila"><span>${esc(p.instancia)}</span><b>${esc(p.rival)}</b><span>${marcador(p)}, ${cancha(p)}</span></div>`).join("");

$("lista-titulos").innerHTML = DATOS.titulos.map(t =>
  `<li><b>${esc(t.anio)}</b><p>${t.torneos.map(n => `<span${n === "Anual" ? ' class="anual"' : ""}>${esc(n)}</span>`).join("")}</p></li>`).join("");

const [mes, anio] = new Intl.DateTimeFormat("en-US", { ...zona, month: "numeric", year: "numeric" }).format(new Date()).split("/").map(Number);
const temporada = mes === 12 ? anio + 1 : anio;
$("temporada-escuelita").textContent = `Categorías para la temporada ${temporada}, según el año de nacimiento.`;
const nacidos = c => c.desde ? `Nacidos en ${temporada - c.hasta} y ${temporada - c.desde}` : `Nacidos de ${temporada - c.hasta} en adelante`;
const edades = c => c.desde ? `${c.desde} y ${c.hasta} años` : `Hasta ${c.hasta} años`;
$("lista-categorias").innerHTML = DATOS.categorias.map(c =>
  `<article><h3>${esc(c.nombre)}</h3><p><strong>${edades(c)}</strong></p><p>${nacidos(c)}</p><p>${esc(c.dias)}</p><b>${esc(c.hora)}</b></article>`).join("");

$("lista-femenino").innerHTML = DATOS.femenino.map(c =>
  `<article><h3>${esc(c.nombre)}</h3>${[c.edades && `<strong>${esc(c.edades)}</strong>`, esc(c.dias), c.nota && esc(c.nota)].filter(Boolean).map(x => `<p>${x}</p>`).join("")}<b>${esc(c.hora)}</b></article>`).join("");

if (DATOS.plantel.length) {
  $("plantel").hidden = document.querySelector(".nav-plantel").hidden = false;
  $("lista-plantel").innerHTML = DATOS.plantel.map(j => `<li><b>${esc(j.numero)}</b>${esc(j.nombre)}<br>${esc(j.puesto)}</li>`).join("");
}
const redes = [];
if (DATOS.instagram) redes.push(["Instagram", "@" + DATOS.instagram, `https://www.instagram.com/${encodeURIComponent(DATOS.instagram)}/`]);
if (DATOS.facebook) redes.push(["Facebook", "Rivadavia Básquet", DATOS.facebook]);
$("redes").innerHTML = redes.map(([red, cuenta, url]) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener"><b>${red}</b><span>${esc(cuenta)}</span></a>`).join("");
}
