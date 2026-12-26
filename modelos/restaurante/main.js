

const IMG = (id, w = 600) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
const $ = (s) => document.querySelector(s);
const soles = (n) => `<small>S/</small>${n.toFixed(2)}`;

const F = {
  ceviche: "1535399831218-d5bd36d1a6b3", ceviche2: "1769830644804-0ede2ee32a62", ceviche3: "1786052599180-aea3127970b6",
  ceviche4: "1664992915025-e5e4bbd67fe1", truchaCruda: "1510130387422-82bed34b37e9", trucha: "1580476262798-bddd9f4b7369",
  trucha2: "1584300005420-38486f627b07", milanesa: "1587606381492-7586d66a04a5", fritoEntero: "1611171711912-e3f6b536f532",
  chicharronPez: "1762941904142-9d91ca413e66", chupe: "1665593998976-d957f2827fe7", chupe2: "1665594051407-7385d281ad76",
  caldoGallina: "1652088079703-38f4a8d6b981", seco: "1608500218987-0f2b3be34b47", seco2: "1608500218861-01091cdc501e",
  guiso: "1608500218882-986df81d55fc", vaporOlla: "1518737003272-dac7c4760d5e", olla: "1603185730021-ddc0c8097059",
  patasca: "1785735364482-0979a960c625", sopa2: "1580052380706-16fcc67ee1da", cordero: "1608500219063-e5164085cd6f",
  arroz: "1625485617425-4eb8ed7d82d4", arrozPato: "1759418661781-2b37f26c4573", jalea: "1698462297918-79ae9314e062",
  arrozMariscos: "1630914441934-a29bf360934c", carne: "1582484732732-0510547a9344", lomo: "1600891964092-4316c288032e",
  bistec: "1659881981676-33ab127152c0", aLoPobre: "1585684276730-a1aeacbf638f", chancho: "1785735011447-9942c0ba0b13",
  chicharron: "1625477811233-044633d10dd1", chicharron2: "1624174782964-e541742299ee", causa: "1766456127047-806cdecdc139",
  sandwich: "1619096252214-ef06c45683e3", sandwich2: "1700937244987-92488ab2ada5", sandwich3: "1642694358592-e4df77878e6d",
  triple: "1627754468549-6ed1a4813a53", desayuno: "1504754524776-8f4f37790ca0", desayuno2: "1493770348161-369560ae357d",
  desayuno3: "1528699633788-424224dc89b5", desayuno4: "1424847651672-bf20a4b0982b", cafeGranos: "1610632380989-680fe40816c6",
  espresso: "1766616460814-c92cec58f898", cafeLeche: "1541167760496-1628856ab772", capuchino: "1777013486360-699af7c80ff3",
  cafe: "1787099812023-c9636ca620dc", arrozLeche: "1590055619273-44b5b6ce52e8", arrozLeche2: "1779805903328-d64e57f3f8b4",
  flan: "1768203635611-c8542d3d1c6f", postre: "1515544645059-de313dd20a58", chaufa: "1603133872878-684f208fb84b",
  limonada: "1513558003720-343f3a99d97b", gaseosa: "1544241907-f3f1f5ded15a", jarra: "1622575464646-c3c26ee5a3db",
  te: "1610478506025-8110cc8f1986", te2: "1544787219-7f47ccb76574", maracuya: "1534596292079-6ab51b3b0507",
  salon: "1667388969250-1c7220bf3f37", salon2: "1517248135467-4c7edcad34c4",
};

/* ------------------------------------------------------------------
   CARTA  (chef: true = está en las recomendaciones del chef publicadas)
------------------------------------------------------------------ */
const carta = [
  { id: "desayunos", cat: "Desayunos", foto: F.desayuno, lema: "Desde las 6:00 a. m.", icon: "desayuno", items: [
    { n: "Desayuno andino", d: "Caldo de gallina chico, pan, tamal y mate de coca o café pasado.", p: 16, f: F.desayuno2, t: "Para el viaje" },
    { n: "Desayuno criollo", d: "Pan con chicharrón, camote frito, salsa criolla y café.", p: 14, f: F.chicharron2 },
    { n: "Desayuno americano", d: "Huevos al gusto, jamón, pan, mantequilla, jugo y café.", p: 15, f: F.desayuno3 },
    { n: "Desayuno continental", d: "Pan, mantequilla, mermelada, jugo de papaya y bebida caliente.", p: 10, f: F.desayuno4 },
    { n: "Tamal con pan", d: "Tamal de cerdo con salsa criolla y pan francés.", p: 7, f: F.desayuno },
    { n: "Jugo surtido", d: "Papaya, plátano y piña, recién licuado.", p: 8, f: F.maracuya },
  ]},
  { id: "caldos", cat: "Caldos y sopas", foto: F.vaporOlla, lema: "Para el frío de tu ciudad", icon: "olla", items: [
    { n: "Caldo de gallina", d: "Gallina de corral, fideo, papa amarilla y huevo. Con canchita.", p: 16, f: F.caldoGallina, chef: true, t: "El más pedido" },
    { n: "Patasca especial", d: "Mote pelado, mondongo y carnes, con hierbabuena y rocoto.", p: 18, f: F.patasca, chef: true },
    { n: "Caldo de cordero", d: "Cordero tierno, papa, chuño y hierbas de la sierra.", p: 18, f: F.cordero, chef: true },
    { n: "Sopa a la minuta", d: "Carne picada, fideo cabello de ángel, leche y orégano.", p: 13, f: F.sopa2 },
    { n: "Chupe de trucha", d: "Trucha, papa, queso fresco, huevo y leche. Bien espeso.", p: 20, f: F.chupe },
    { n: "Sopa criolla", d: "Carne, fideo, leche, huevo y pan tostado.", p: 13, f: F.chupe2 },
    { n: "Caldo de cabeza (domingos)", d: "El de la tradición de la sierra, con mote y hierbabuena.", p: 15, f: F.olla },
  ]},
  { id: "truchas", cat: "Truchas y marisquería", foto: F.truchaCruda, lema: "Trucha fresca de la sierra", icon: "trucha", items: [
    { n: "Ceviche de trucha", d: "Trucha en limón, cebolla, ají limo, camote y choclo.", p: 25, f: F.ceviche, chef: true },
    { n: "Tiradito de trucha", d: "Láminas de trucha en crema de ají amarillo.", p: 26, f: F.ceviche3 },
    { n: "Trucha al ajo", d: "Trucha entera dorada en mantequilla y ajos. Con arroz y papas.", p: 27, f: F.trucha, chef: true },
    { n: "Milanesa de trucha", d: "Filete apanado, arroz, papas fritas y ensalada.", p: 25, f: F.milanesa, chef: true },
    { n: "Trucha frita", d: "Trucha entera crocante, arroz, papas y sarza.", p: 24, f: F.fritoEntero },
    { n: "Chicharrón de trucha", d: "Trozos crocantes con yuca frita y salsa tártara.", p: 26, f: F.chicharronPez },
    { n: "Ceviche de pescado", d: "Pesca del día en leche de tigre, camote y cancha.", p: 30, f: F.ceviche4 },
    { n: "Ceviche mixto", d: "Pescado, langostinos, pulpo y calamar.", p: 35, f: F.ceviche2 },
    { n: "Jalea mixta", d: "Mariscos y pescado fritos, yuca y sarza criolla.", p: 38, f: F.jalea },
    { n: "Arroz con mariscos", d: "Arroz norteño con mariscos y un toque de ají panca.", p: 32, f: F.arrozMariscos },
  ]},
  { id: "norte", cat: "Platos del Norte", foto: F.seco, lema: "Como en Chiclayo y Trujillo", icon: "pato", items: [
    { n: "Arroz con pato", d: "Arroz verde al culantro con pierna de pato y sarza criolla.", p: 32, f: F.arrozPato, chef: true },
    { n: "Seco de cabrito", d: "Cabrito al culantro y chicha de jora, con frejoles y yuca.", p: 32, f: F.seco, t: "Norteño" },
    { n: "Seco de cordero", d: "Cordero en salsa de culantro, frejoles y arroz.", p: 30, f: F.seco2 },
    { n: "Frejoles con cabrito", d: "Frejol canario, arroz y cabrito guisado.", p: 30, f: F.guiso },
    { n: "Arroz con pollo", d: "Arroz verde, presa de pollo y papa a la huancaína.", p: 20, f: F.arroz },
    { n: "Causa de pollo", d: "Papa amarilla prensada con ají y relleno de pollo.", p: 16, f: F.causa },
  ]},
  { id: "casa", cat: "Platos de la casa", foto: F.lomo, lema: "Criollos y bien servidos", icon: "cubiertos", items: [
    { n: "Lomo de la casa", d: "El de la casa: lomo saltado al wok con nuestra salsa, papas y arroz.", p: 34, f: F.lomo, t: "De la casa" },
    { n: "Lomo saltado", d: "Lomo fino, cebolla, tomate y papas fritas. Con arroz.", p: 30, f: F.bistec },
    { n: "Saltado de carne", d: "Carne de res salteada con papas y arroz.", p: 22, f: F.carne },
    { n: "Bistec a lo pobre", d: "Bistec, huevo frito, plátano, papas y arroz.", p: 28, f: F.aLoPobre },
    { n: "Chicharrón de cerdo", d: "Con mote, camote frito y sarza criolla.", p: 26, f: F.chicharron },
    { n: "Chancho al horno", d: "Con papas doradas y ensalada fresca.", p: 28, f: F.chancho },
    { n: "Tallarín saltado", d: "Tallarín al wok con pollo o carne.", p: 20, f: F.chaufa },
    { n: "Milanesa de pollo", d: "Con papas fritas, arroz y ensalada.", p: 20, f: F.milanesa },
  ]},
  { id: "sandwiches", cat: "Sándwiches", foto: F.sandwich2, lema: "Para llevar en el viaje", icon: "sandwich", items: [
    { n: "Sándwich de pollo", d: "Pollo deshilachado con mayonesa casera y lechuga.", p: 10, f: F.sandwich, t: "Para la ruta" },
    { n: "Pan con chicharrón", d: "Chicharrón, camote y salsa criolla.", p: 12, f: F.chicharron2 },
    { n: "Butifarra", d: "Jamón del país y salsa criolla.", p: 11, f: F.sandwich3 },
    { n: "Lomito al jugo", d: "Lomo saltado en pan francés.", p: 14, f: F.sandwich2 },
    { n: "Triple", d: "Huevo, palta y tomate en pan de molde.", p: 9, f: F.triple },
  ]},
  { id: "cafes", cat: "Nuestros cafés", foto: F.cafeGranos, lema: "Granos de la selva", icon: "taza", items: [
    { n: "Café pasado", d: "Pasado gota a gota, como en casa.", p: 5, f: F.cafe },
    { n: "Espresso", d: "Fuerte y puro.", p: 6, f: F.espresso },
    { n: "Americano", d: "En grano, pasado a máquina.", p: 6, f: F.cafeGranos },
    { n: "Café con leche", d: "Pasado con leche caliente.", p: 7, f: F.cafeLeche },
    { n: "Cappuccino", d: "Espresso con leche vaporizada.", p: 9, f: F.capuchino },
  ]},
  { id: "bebidas", cat: "Infusiones y bebidas", foto: F.te, lema: "Calientes y heladas", icon: "copa", items: [
    { n: "Mate de coca", d: "Con hojas enteras.", p: 4, f: F.te },
    { n: "Mate de muña", d: "Hierba de la sierra, buena para la digestión.", p: 4, f: F.te2 },
    { n: "Emoliente", d: "Caliente, con linaza y limón.", p: 4, f: F.te },
    { n: "Chicha morada (jarra 1 L)", d: "Hecha en casa. Vaso: S/ 4.", p: 12, f: F.jarra },
    { n: "Limonada (jarra 1 L)", d: "Recién exprimida. Vaso: S/ 4.", p: 12, f: F.limonada },
    { n: "Gaseosa 500 ml", d: "Inca Kola o Coca-Cola.", p: 4, f: F.gaseosa },
    { n: "Agua mineral", d: "625 ml, con o sin gas.", p: 3, f: F.maracuya },
    { n: "Cerveza 620 ml", d: "Pilsen o Cusqueña.", p: 11, f: F.gaseosa },
  ]},
  { id: "postres", cat: "Postres", foto: F.arrozLeche, lema: "El final dulce", icon: "postre", items: [
    { n: "Arroz con leche", d: "Cremoso, con canela y clavo.", p: 6, f: F.arrozLeche2 },
    { n: "Combinado", d: "Arroz con leche y mazamorra morada.", p: 7, f: F.arrozLeche, t: "Tradicional" },
    { n: "Flan casero", d: "Con caramelo.", p: 7, f: F.flan },
    { n: "Mazamorra morada", d: "Con frutas secas y canela.", p: 6, f: F.postre },
  ]},
];
const ROMANOS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const plato = (nombre) => carta.flatMap((c) => c.items).find((i) => i.n === nombre);

$("#indice").innerHTML = carta.map((c, i) => `
  <li><button type="button" class="indice__item" data-i="${i}"><span class="indice__num">${ROMANOS[i]}</span><span>${c.cat}</span><small>${c.items.length}</small></button></li>`).join("");
const indiceBtns = [...document.querySelectorAll(".indice__item")];

function abrirPagina(i, mover) {
  const c = carta[i];
  indiceBtns.forEach((b, k) => b.classList.toggle("is-on", k === i));
  const destacados = c.items.slice(0, 3);
  const hoja = $("#hoja");
  hoja.classList.remove("is-in"); void hoja.offsetWidth;
  hoja.innerHTML = `
    <header class="hoja__head">
      <span class="hoja__num">${ROMANOS[i]}</span>
      <div><h3>${c.cat}</h3><p>${c.lema}</p></div>
      <span class="hoja__icono"><svg class="ico"><use href="#i-${c.icon}"/></svg></span>
    </header>
    <div class="hoja__fotos">${destacados.map((d) => `<figure><img src="${IMG(d.f, 500)}" alt="${d.n}" /><figcaption>${d.n}</figcaption></figure>`).join("")}</div>
    <ul class="hoja__platos">
      ${c.items.map((it) => `
        <li class="plato">
          <img class="plato__img" src="${IMG(it.f, 160)}" alt="" loading="lazy" />
          <div class="plato__txt">
            <p class="plato__linea"><span class="plato__n">${it.n}</span><span class="plato__puntos"></span><span class="plato__p">${soles(it.p)}</span></p>
            <p class="plato__d">${it.d}${it.chef ? ' <span class="tag tag--chef">Del chef</span>' : ""}${it.t ? ` <span class="tag">${it.t}</span>` : ""}</p>
          </div>
        </li>`).join("")}
    </ul>
    <p class="hoja__pie">Página ${i + 1} de ${carta.length}</p>`;
  hoja.classList.add("is-in");
  if (mover) {
    const top = hoja.getBoundingClientRect().top + scrollY - $(".topbar").offsetHeight - (innerWidth < 860 ? $("#indiceWrap").offsetHeight + 10 : 20);
    if (top < scrollY) scrollTo({ top, behavior: "smooth" });
    const activo = indiceBtns[i], lista = $("#indice");
    if (lista.scrollWidth > lista.clientWidth) lista.scrollTo({ left: activo.offsetLeft - lista.clientWidth / 2 + activo.clientWidth / 2, behavior: "smooth" });
  }
}
indiceBtns.forEach((b) => b.addEventListener("click", () => abrirPagina(+b.dataset.i, true)));
abrirPagina(0);

/* ------------------------------------------------------------------
   INICIO
------------------------------------------------------------------ */

const momentos = [
  { id: "desayuno", h: "6:00 – 11:30", desde: 6, i: "sol", t: "Desayuno", f: F.desayuno2, x: "Para los que salen temprano a la ruta o al trabajo.", p: ["Desayuno andino", "Caldo de gallina", "Café pasado"] },
  { id: "almuerzo", h: "11:30 – 4:00", desde: 11.5, i: "cubiertos", t: "Almuerzo", f: F.arrozPato, x: "La hora de los platos del Norte, la trucha y los criollos.", p: ["Arroz con pato", "Ceviche de trucha", "Lomo de la casa"] },
  { id: "lonche", h: "4:00 – 7:00", desde: 16, i: "taza", t: "Lonche", f: F.capuchino, x: "Café de la selva central, sándwiches y algo dulce.", p: ["Cappuccino", "Sándwich de pollo", "Arroz con leche"] },
  { id: "cena", h: "7:00 – 10:00", desde: 19, i: "luna", t: "Cena", f: F.patasca, x: "Algo caliente para cerrar el día.", p: ["Patasca especial", "Caldo de cordero", "Mate de muña"] },
];
function momentoActual() {
  const d = new Date(), h = d.getHours() + d.getMinutes() / 60;
  if (h < 6 || h >= 22) return { i: 0, abierto: false };
  let k = 0; momentos.forEach((m, j) => { if (h >= m.desde) k = j; });
  return { i: k, abierto: true };
}
$("#momentos").innerHTML = momentos.map((m, i) => `
  <li><button type="button" class="momento" data-i="${i}"><svg class="ico"><use href="#i-${m.i}"/></svg><span><strong>${m.t}</strong><small>${m.h}</small></span></button></li>`).join("");
const momentoBtns = [...document.querySelectorAll(".momento")];
function mostrarMomento(i, esAhora) {
  const m = momentos[i];
  momentoBtns.forEach((b, k) => b.classList.toggle("is-on", k === i));
  $("#ahoraPanel").innerHTML = `
    <div class="ahora__foto" style="background-image:url('${IMG(m.f, 1000)}')"><span class="ahora__chip">${esAhora ? "Ahora" : m.h}</span></div>
    <div class="ahora__txt">
      <h3>${m.t}</h3><p>${m.x}</p>
      <ul>${m.p.map((n) => { const it = plato(n); return `<li><span>${n}</span><b>${it ? soles(it.p) : ""}</b></li>`; }).join("")}</ul>
    </div>`;
}
const ya = momentoActual();
$("#ahoraTitulo").textContent = ya.abierto ? `Es hora de ${momentos[ya.i].t.toLowerCase()}` : "Abrimos a las 6:00 a. m. con el desayuno";
mostrarMomento(ya.i, ya.abierto);
momentoBtns.forEach((b) => b.addEventListener("click", () => mostrarMomento(+b.dataset.i, ya.abierto && +b.dataset.i === ya.i)));

const chef = carta.flatMap((c) => c.items.filter((i) => i.chef || i.t === "De la casa").map((i) => ({ ...i, cat: c.cat })));
$("#tira").innerHTML = chef.map((t, i) => `
  <article class="tarjeta">
    <img src="${IMG(t.f, 700)}" alt="${t.n}" loading="lazy" />
    <div class="tarjeta__txt"><span class="tarjeta__num">${String(i + 1).padStart(2, "0")}</span><p class="tarjeta__cat">${t.cat}</p><p class="tarjeta__n">${t.n}</p><p class="tarjeta__p">${soles(t.p)}</p></div>
  </article>`).join("");
const pista = $("#tira");
const paso = () => (pista.querySelector(".tarjeta")?.offsetWidth || 300) + 16;
$("#tiraIzq").addEventListener("click", () => pista.scrollBy({ left: -paso(), behavior: "smooth" }));
$("#tiraDer").addEventListener("click", () => pista.scrollBy({ left: paso(), behavior: "smooth" }));

/* ------------------------------------------------------------------
   HOTEL
------------------------------------------------------------------ */
const servicios = [["wifi", "Wifi gratis"], ["auto", "Estacionamiento"], ["nino", "Sillas para niños"], ["tarjeta", "Tarjetas y Yape"], ["bolsa", "Para llevar"], ["taza", "Café pasado"], ["postre", "Postres caseros"], ["campana", "Reservas"]];
$("#servicios").innerHTML = servicios.map(([i, t]) => `<li><svg class="ico"><use href="#i-${i}"/></svg><span>${t}</span></li>`).join("");

const mesas = [{"n": "Junto a la ventana", "c": "2 a 4 personas", "f": ["1559339352-11d035aa65de", "1414235077428-338989a2e8c0", "1504674900247-0877df9cc836"], "x": ["Luz de día y vista a la calle", "La primera que se ocupa", "Ideal para almorzar"], "t": "La más pedida"}, {"n": "Salón principal", "c": "2 a 8 personas", "f": ["1517248135467-4c7edcad34c4", "1555396273-367ea4eb4db5", "1544025162-d76694265947"], "x": ["Mesas que se juntan", "Sillas para niños", "Cerca de la cocina abierta"], "t": ""}, {"n": "Mesa familiar", "c": "8 a 14 personas", "f": ["1530062845289-9109b2c9c868", "1466978913421-dad2ebd01d17", "1600891964092-4316c288032e"], "x": ["Una sola mesa larga", "Fuentes para compartir", "Torta propia, sin costo"], "t": ""}, {"n": "Terraza", "c": "2 a 6 personas", "f": ["1552566626-52f8b828add9", "1424847651672-bf20a4b0982b", "1414235077428-338989a2e8c0"], "x": ["Al aire libre, con calefactor", "Puedes venir con tu mascota", "Café y postres toda la tarde"], "t": ""}, {"n": "Salón privado", "c": "15 a 40 personas", "f": ["1590846406792-0adc7f938f1d", "1555396273-367ea4eb4db5", "1504674900247-0877df9cc836"], "x": ["Cumpleaños, bautizos y empresas", "Menú cerrado por persona", "Pantalla y música"], "t": ""}];
$("#roomTabs").innerHTML = mesas.map((r, i) => `<li><button type="button" class="tab" role="tab" data-i="${i}"><span>${r.n}</span><b>${r.c.replace(" personas", "")}</b></button></li>`).join("");
const tabs = [...document.querySelectorAll(".tab")]; let mesa = 0;
const reserva = { dia: "", hora: "7:30 p. m.", son: "4" };
function verMesa(i) {
  mesa = i; const r = mesas[i]; tabs.forEach((t, k) => { t.classList.toggle("is-on", k === i); t.setAttribute("aria-selected", k === i); });
  const panel = $("#roomPanel"); panel.classList.remove("is-in"); void panel.offsetWidth;
  panel.innerHTML = `<div class="cuarto__fotos"><img class="cuarto__grande" src="${IMG(r.f[0], 1100)}" alt="${r.n}" /><img src="${IMG(r.f[1], 500)}" alt="" /><img src="${IMG(r.f[2], 500)}" alt="" />${r.t ? `<span class="cuarto__tag">${r.t}</span>` : ""}</div>
    <div class="cuarto__info"><div class="cuarto__head"><h3>${r.n}</h3></div><p class="cuarto__cap"><svg class="ico ico--sm"><use href="#i-cubiertos"/></svg>${r.c}</p><ul class="check">${r.x.map((x) => `<li>${x}</li>`).join("")}</ul>
    <form class="rsv"><label>Día<input type="date" name="dia" required value="${reserva.dia}"></label><label>Hora<select name="hora">${["12:30 p. m.", "1:30 p. m.", "3:00 p. m.", "7:30 p. m.", "8:30 p. m."].map((h) => `<option ${h === reserva.hora ? "selected" : ""}>${h}</option>`).join("")}</select></label><label>Personas<input type="number" name="son" min="1" max="40" required value="${reserva.son}"></label><button class="btn">Reservar esta mesa</button></form></div>`;
  panel.classList.add("is-in");
}
const manana = new Date(Date.now() + 864e5); reserva.dia = new Date(manana - manana.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
$("#roomPanel").addEventListener("input", (e) => { reserva[e.target.name] = e.target.value; });
$("#roomPanel").addEventListener("submit", (e) => { e.preventDefault(); const d = new Date(reserva.dia + "T12:00").toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" }); window.open("https://wa.me/51900000000?text=" + encodeURIComponent(`Hola, quiero reservar una mesa en Tu Nombre:\n\n• ${mesas[mesa].n}\n• ${d}, ${reserva.hora}\n• ${reserva.son} personas`), "_blank"); });
tabs.forEach((t) => t.addEventListener("click", () => verMesa(+t.dataset.i)));
verMesa(0);

const estadia = [
  { h: "Antes", i: "campana", t: "Te confirmamos", x: "Respondemos tu mensaje con la mesa y el nombre." },
  { h: "Al llegar", i: "copa", t: "Mesa puesta", x: "Dices tu nombre en la puerta y te sientas." },
  { h: "10 min", i: "olla", t: "Algo caliente", x: "Una sopita de la casa mientras eliges." },
  { h: "La mesa", i: "cubiertos", t: "A compartir", x: "Los platos salen juntos, para que todos coman a la vez." },
  { h: "El final", i: "postre", t: "El postre", x: "Si es cumpleaños, avisas y apagamos las luces." },
];
$("#estadia").innerHTML = estadia.map((e) => `
  <li class="estadia__paso reveal"><span class="estadia__h">${e.h}</span><span class="estadia__i"><svg class="ico"><use href="#i-${e.i}"/></svg></span><strong>${e.t}</strong><p>${e.x}</p></li>`).join("");

/* ------------------------------------------------------------------
   LA CASA
------------------------------------------------------------------ */

const pisos = [{ x: 50, y: 50, t: "El salón", s: "Primer piso", d: "", i: "cubiertos" }];
$("#puntos").innerHTML = pisos.map((p, i) => `<button type="button" class="punto" data-i="${i}" style="left:${p.x}%;top:${p.y}%" aria-label="${p.t}">${i + 1}</button>`).join("");
const puntos = [...document.querySelectorAll(".punto")];
function verPiso(i) {
  const p = pisos[i];
  puntos.forEach((b, k) => b.classList.toggle("is-on", k === i));
  $("#pisoInfo").innerHTML = `
    <span class="piso__n">${String(i + 1).padStart(2, "0")}</span>
    <svg class="ico piso__i"><use href="#i-${p.i}"/></svg>
    <p class="piso__s">${p.s}</p><h3>${p.t}</h3><p>${p.d}</p>
    <ol class="piso__lista">${pisos.map((q, k) => `<li class="${k === i ? "is-on" : ""}"><button type="button" data-i="${k}">${k + 1}. ${q.t}</button></li>`).join("")}</ol>`;
  document.querySelectorAll(".piso__lista button").forEach((b) => b.addEventListener("click", () => verPiso(+b.dataset.i)));
}
puntos.forEach((b) => b.addEventListener("click", () => verPiso(+b.dataset.i)));
verPiso(0);

const regiones = [
  { r: "Costa norte", i: "pato", f: F.arrozPato, x: "Recetas de Chiclayo y Trujillo.", p: ["Arroz con pato", "Seco de cabrito", "Frejoles con cabrito", "Ceviches"] },
  { r: "Sierra central", i: "olla", f: F.patasca, x: "Lo que se come en la sierra para el frío.", p: ["Patasca", "Caldo de cordero", "Caldo de gallina", "Trucha"] },
  { r: "Selva central", i: "taza", f: F.cafeGranos, x: "Lo que baja de la selva.", p: ["Café pasado", "Café en grano", "Frutas para jugos"] },
];
$("#regiones").innerHTML = regiones.map((g) => `
  <article class="region reveal">
    <div class="region__img" style="background-image:url('${IMG(g.f, 700)}')"><span class="region__icon"><svg><use href="#i-${g.i}"/></svg></span></div>
    <div class="region__body"><h3>${g.r}</h3><p>${g.x}</p><ul>${g.p.map((x) => `<li>${x}</li>`).join("")}</ul></div>
  </article>`).join("");

const cafes = [["Espresso", "Fuerte y puro"], ["Pasado", "Gota a gota"], ["Americano", "En grano, pasado a máquina"], ["Con leche", "Pasado con leche"], ["Cappuccino", "Espresso con leche vaporizada"]];
$("#cafes").innerHTML = cafes.map(([n, d]) => `<li><svg class="ico ico--sm"><use href="#i-taza"/></svg><strong>${n}</strong><span>${d}</span></li>`).join("");

$("#mosaico").innerHTML = [F.caldoGallina, F.salon, F.ceviche, F.arrozPato, F.salon2, F.trucha, F.capuchino, F.seco, F.jalea]
  .map((id, i) => `<figure class="reveal"><img src="${IMG(id, 700)}" alt="" loading="lazy" style="aspect-ratio:${[3 / 4, 4 / 3, 1, 4 / 5, 3 / 2, 1, 3 / 4, 4 / 3, 1][i]}" /></figure>`).join("");

/* ------------------------------------------------------------------
   VIAJEROS
------------------------------------------------------------------ */
const opiniones = [
  { n: "Rocío A.", o: "vino con su familia", s: 5, src: "ejemplo", t: "Parada obligada cada vez que salimos en familia. El caldo de gallina bien cargado y el mate de coca nos cayó perfecto." },
  { n: "Jorge L.", o: "vecino", s: 5, src: "ejemplo", t: "La patasca es otra cosa. Porciones grandes y el local limpio." },
  { n: "Pamela S.", o: "celebró su cumpleaños", s: 4, src: "ejemplo", t: "Reservé para doce por WhatsApp y la mesa estaba lista. Hasta nos guardaron la torta." },
  { n: "Wilfredo C.", o: "chofer de la ruta", s: 4, src: "ejemplo", t: "Buen tiradito de trucha. A la hora punta demora un poco, pero vale la pena." },
  { n: "Mariela T.", o: "clienta de los domingos", s: 5, src: "ejemplo", t: "El arroz con pato como en el Norte. Y el café pasado, riquísimo." },
  { n: "Ing. Raúl P.", o: "viaja por trabajo cada mes", s: 4, src: "ejemplo", t: "Almuerzo rápido, factura al momento y estacionamiento. Siempre vuelvo." },
];
$("#citaPuntos").innerHTML = opiniones.map((_, i) => `<button type="button" data-i="${i}" aria-label="Opinión ${i + 1}"></button>`).join("");
const citaPuntos = [...document.querySelectorAll("#citaPuntos button")];
let cita = 0, citaTimer;
function verCita(i) {
  cita = (i + opiniones.length) % opiniones.length;
  const o = opiniones[cita], marco = $("#cita");
  marco.classList.remove("is-in"); void marco.offsetWidth;
  marco.innerHTML = `
    <span class="comilla" aria-hidden="true">“</span>
    <blockquote>${o.t}</blockquote>
    <p class="cita__autor"><strong>${o.n}</strong> · ${o.o}</p>
    <p class="cita__meta"><span class="stars">${"★".repeat(o.s)}<i>${"★".repeat(5 - o.s)}</i></span> ${o.src} · ejemplo</p>`;
  marco.classList.add("is-in");
  citaPuntos.forEach((b, k) => b.classList.toggle("is-on", k === cita));
  clearInterval(citaTimer); citaTimer = setInterval(() => verCita(cita + 1), 7000);
}
$("#citaIzq").addEventListener("click", () => verCita(cita - 1));
$("#citaDer").addEventListener("click", () => verCita(cita + 1));
citaPuntos.forEach((b) => b.addEventListener("click", () => verCita(+b.dataset.i)));
verCita(0);

const palabras = [["buen caldo de gallina", 5], ["parada obligatoria", 5], ["buena atención", 4], ["saltado de carne", 3], ["el mate", 3], ["bistec", 2], ["buen precio", 3], ["porciones grandes", 4], ["la sierra", 2], ["el camino", 2], ["tiradito de trucha", 2], ["patasca", 3]];
$("#palabras").innerHTML = palabras.map(([t, w]) => `<span class="palabra p${w}">${t}</span>`).join("");

const consejos = [
  { i: "hoja", t: "Empieza con un mate", x: "Lo servimos con hierbas frescas." },
  { i: "olla", t: "Come liviano", x: "Mejor un caldo que un plato pesado si sigues viaje." },
  { i: "reloj", t: "Ve con calma", x: "Camina despacio y descansa un rato antes de seguir manejando." },
  { i: "luna", t: "Abrígate de noche", x: "En tu ciudad la noche es fría todo el año. Lleva casaca." },
];
$("#consejos").innerHTML = consejos.map((c, i) => `
  <li class="consejo reveal"><span class="consejo__n">${i + 1}</span><svg class="ico"><use href="#i-${c.i}"/></svg><strong>${c.t}</strong><p>${c.x}</p></li>`).join("");

/* ------------------------------------------------------------------
   LA RUTA
------------------------------------------------------------------ */
const trayecto = [
  { c: "El terminal", km: "2 km", t: "8 min", d: "Taxi en la puerta" },
  { c: "La plaza", km: "300 m", t: "4 min a pie", d: "Dos cuadras" },
  { c: "tu ciudad", km: "Aquí", t: "Tu Nombre", d: "Av. Principal 123", aqui: true },
  { c: "El mercado", km: "600 m", t: "8 min a pie", d: "Por la avenida" },
  { c: "El aeropuerto", km: "14 km", t: "35 min", d: "Te ayudamos con el taxi" },
];
$("#trayecto").innerHTML = trayecto.map((p) => `
  <li class="parada${p.aqui ? " parada--aqui" : ""}">
    <span class="parada__punto">${p.aqui ? '<b style="display:grid;place-items:center;height:100%">★</b>' : ""}</span>
    <strong>${p.c}</strong><span class="parada__km">${p.km} · ${p.t}</span><small>${p.d}</small>
  </li>`).join("");
$("#desvios").innerHTML = [["En auto", "cochera propia", "avisa al llegar"], ["En bus", "paradero a una cuadra", "todo el día"]]
  .map(([c, k, d]) => `<p class="desvio"><svg class="ico ico--sm"><use href="#i-montana"/></svg><strong>${c}</strong> ${k} <small>${d}</small></p>`).join("");

const horario = [["Lunes a sábado", "6:00 a. m. – 10:00 p. m."], ["Domingos", "7:00 a. m. – 10:00 p. m."]];
$("#horario").innerHTML = horario.map(([d, h]) => `<div><dt>${d}</dt><dd>${h}</dd></div>`).join("");

const faq = [
  ["¿Tienen estacionamiento?", "Sí, tenemos cochera al costado, sin costo mientras comes."],
  ["¿Puedo pedir para llevar?", "Sí. Todos los platos se pueden pedir para llevar, y también puedes recogerlos desde tu auto."],
  ["¿Atienden grupos y buses?", "Sí. Escríbenos por WhatsApp con la hora de llegada y cuántas personas son, y tenemos todo listo."],
  ["¿Aceptan tarjetas?", "Sí, aceptamos tarjetas de crédito y débito, además de efectivo."],
  ["¿Puedo llevar mi torta?", "Sí, sin costo. Avísanos al reservar y la guardamos en frío."],
  ["¿Hasta qué hora guardan la mesa?", "Quince minutos. Si te demoras, escríbenos y te esperamos."],
  ["¿Emiten factura?", "Sí. Danos tu RUC al pedir la cuenta."],
  ["¿Hay wifi?", "Sí, gratis en todo el local."],
];
$("#faq").innerHTML = faq.map(([q, a]) => `<details class="qa reveal"><summary>${q}</summary><p>${a}</p></details>`).join("");

/* ------------------------------------------------------------------
   VISTAS: una sección a la vez, cambiada con el menú
------------------------------------------------------------------ */
const views = [...document.querySelectorAll(".view")];
const navLinks = [...document.querySelectorAll(".nav a")];

const revealer = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) { en.target.classList.add("is-in"); revealer.unobserve(en.target); }
}), { threshold: 0.1 });

function videosDe(vista) {
  document.querySelectorAll("main video").forEach((v) => (vista.contains(v) ? v.play().catch(() => {}) : v.pause()));
}
function mostrar() {
  const id = (location.hash || "#inicio").slice(1);
  const vista = views.find((v) => v.id === id) || views[0];
  views.forEach((v) => v.classList.toggle("is-active", v === vista));
  navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.view === vista.id));
  document.body.classList.toggle("is-dark", vista.hasAttribute("data-dark"));
  document.body.dataset.vista = vista.id;
  scrollTo(0, 0);
  vista.querySelectorAll(".reveal:not(.is-in)").forEach((el) => revealer.observe(el));
  videosDe(vista);
}
addEventListener("hashchange", mostrar);
mostrar();

const counter = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (!en.isIntersecting) return;
  const el = en.target, fin = +el.dataset.count, suf = el.dataset.suffix || "";
  const fmt = (n) => (el.dataset.sep ? n.toLocaleString("en-US") : n) + suf;
  let t0; const step = (t) => { t0 ??= t; const k = Math.min((t - t0) / 1400, 1); el.textContent = fmt(Math.round(fin * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); counter.unobserve(el);
}), { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach((el) => counter.observe(el));

/* ------------------------------------------------------------------
   CARTA QR
------------------------------------------------------------------ */
const qrModal = $("#qrModal");
$("#qrBtn").addEventListener("click", () => {
  const url = location.origin + location.pathname + "#carta";
  if (window.qrcode) {
    const qr = qrcode(0, "H"); qr.addData(url); qr.make();
    $("#qrCode").innerHTML = qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
  } else $("#qrCode").textContent = "No se pudo generar el QR (sin conexión).";
  $("#qrUrl").textContent = url;
  qrModal.showModal();
});
$("#qrClose").addEventListener("click", () => qrModal.close());
qrModal.addEventListener("click", (e) => { if (e.target === qrModal) qrModal.close(); });
$("#qrPrint").addEventListener("click", () => print());

/* ------------------------------------------------------------------
   Detalles
------------------------------------------------------------------ */
function estado() {
  const d = new Date(), h = d.getHours() + d.getMinutes() / 60, abre = d.getDay() === 0 ? 7 : 6;
  const abierto = h >= abre && h < 22;
  $("#status").classList.toggle("is-closed", !abierto);
  $("#statusText").textContent = abierto ? "Abierto ahora · hasta las 10:00 p. m." : `Cerrado · abrimos a las ${h >= 22 && d.getDay() === 6 ? 7 : abre}:00 a. m.`;
}
estado(); setInterval(estado, 60000);

const vapor = $(".half__vapor");
if (innerWidth > 900 && vapor) vapor.src = vapor.dataset.srcHd;

$("#year").textContent = new Date().getFullYear();
$(".libro").addEventListener("click", (e) => { e.preventDefault(); alert("Libro de Reclamaciones virtual: disponible en la versión final."); });
