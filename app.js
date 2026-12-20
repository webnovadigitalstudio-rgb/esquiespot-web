(() => {
  const T = {
    es: {
      nav1:"La escuela", nav2:"Clases", nav3:"Tarifas", nav4:"Contacto", cta:"Reservar",
      h_tag:"Espot Esquí · Pallars Sobirà",
      h_txt:"Clases de esquí y snowboard en la estación de Espot Esquí. Desde los primeros deslizamientos hasta el nivel más técnico.",
      h_b1:"Reserva tu clase", h_b2:"Ver tarifas",
      x1:"fundada en Súper Espot", x2:"deportes: esquí y snowboard", x3b:"Todas", x3:"las edades y niveles", x4:"alumnos por monitor",
      e_k:"La escuela", e_t:"Casi medio siglo enseñando a deslizarse en el Pirineo",
      e_p1:"La escuela nació en 1980 en la estación de Súper Espot, una de las pioneras del esquí en Cataluña, que hoy forma parte del grupo FGC con el nombre de Espot Esquí.",
      e_p2:"Seguimos siendo un equipo con ganas de transmitir nuestra pasión por la nieve: listos para disfrutar juntos y ayudarte a mejorar, sea cual sea tu punto de partida.",
      e_cap:"El equipo, a pie de pista",
      cita:"Cada día de nieve es único. Queremos que te lleves <em>grandes recuerdos</em> de tu estancia en Espot.",
      c_k:"Clases", c_t:"Esquí o tabla. Tú eliges.",
      c1_t:"Clases de esquí", c1_p:"Iniciación y tecnificación adaptadas a lo que necesita cada alumno. Elegimos las pistas que mejor encajan con tu nivel y con los ejercicios de cada día.",
      c2_t:"Clases de snowboard", c2_p:"Para los que preferís la tabla: la mejor técnica y algunos trucos para disfrutarla con seguridad y precisión.",
      m1_t:"Particulares", m1_p:"Un monitor solo para ti o para tu familia. Atención personalizada para conocer bien la estación y mejorar la técnica.",
      m2_t:"En grupo", m2_p:"Comparte la clase con esquiadores de un nivel parecido al tuyo y mejorad juntos. Consúltanos las tarifas de grupo.",
      t_k:"Tarifas", t_t:"Precio por clase, no por persona", t_s:"Esquí o snowboard · todas las edades · todos los niveles",
      t_1h:"1 hora", t_2h:"2 horas", al1:"alumno", aln:"alumnos", pp:"{x} € por persona",
      t_av:"Reserva con antelación, sobre todo en los días de más afluencia:",
      d1:"Navidad", d2:"Fin de año", d3:"Reyes", d4:"Carnaval", d5:"Semana Santa",
      r_k:"Contacto", r_t:"Ven a esquiar y a surfear con nosotros",
      r_p:"Cuéntanos qué buscas y te confirmamos la clase por WhatsApp o por teléfono.",
      r_tel:"Teléfono y WhatsApp", r_mail:"Correo", r_lloc:"Dónde estamos", r_soc:"También puedes reservar en",
      f_t:"Pide tu clase", f_nom:"Nombre", f_dia:"Día", f_hora:"Hora preferida", f_esp:"Deporte", f_e1:"Esquí",
      f_dur:"Duración", f_al:"Alumnos", f_niv:"Nivel y edades", f_niv_ph:"Ej.: dos niños de 6 y 8 años, primera vez",
      f_tot:"Precio orientativo", f_env:"Enviar por WhatsApp", f_err:"Pon tu nombre y el día, por favor.",
      p_txt:"Clases de esquí y snowboard en Espot Esquí desde 1980.", p_leg:"Textos legales",
      msg:"Hola! Querría reservar una clase.\n\nNombre: {nom}\nDía: {dia} a las {hora}\nDeporte: {esp}\nDuración: {dur}\nAlumnos: {al}\nNivel/edades: {niv}\nPrecio orientativo: {preu} €",
      title:"Escola Esquí Espot · Clases de esquí y snowboard desde 1980"
    },
    ca: {
      nav1:"L'escola", nav2:"Classes", nav3:"Tarifes", nav4:"Contacte", cta:"Reservar",
      h_tag:"Espot Esquí · Pallars Sobirà",
      h_txt:"Classes d'esquí i snowboard a l'estació d'Espot Esquí. Des de les primeres lliscades fins al nivell més tècnic.",
      h_b1:"Reserva la teva classe", h_b2:"Veure tarifes",
      x1:"fundada a Súper Espot", x2:"esports: esquí i snowboard", x3b:"Totes", x3:"les edats i nivells", x4:"alumnes per monitor",
      e_k:"L'escola", e_t:"Gairebé mig segle ensenyant a lliscar al Pirineu",
      e_p1:"L'escola va néixer el 1980 a l'estació de Súper Espot, una de les pioneres de l'esquí a Catalunya, que avui forma part del grup FGC amb el nom d'Espot Esquí.",
      e_p2:"Continuem sent un equip amb ganes de transmetre la nostra passió per la neu: a punt per gaudir junts i ajudar-te a millorar, sigui quin sigui el teu punt de partida.",
      e_cap:"L'equip, a peu de pista",
      cita:"Cada dia de neu és únic. Volem que t'enduguis <em>grans records</em> de la teva estada a Espot.",
      c_k:"Classes", c_t:"Esquí o taula. Tu tries.",
      c1_t:"Classes d'esquí", c1_p:"Iniciació i tecnificació adaptades al que necessita cada alumne. Triem les pistes que millor encaixen amb el teu nivell i amb els exercicis de cada dia.",
      c2_t:"Classes de snowboard", c2_p:"Per als que preferiu la taula: la millor tècnica i alguns trucs per gaudir-ne amb seguretat i precisió.",
      m1_t:"Particulars", m1_p:"Un monitor només per a tu o per a la teva família. Atenció personalitzada per conèixer bé l'estació i millorar la tècnica.",
      m2_t:"En grup", m2_p:"Comparteix la classe amb esquiadors d'un nivell semblant al teu i milloreu junts. Consulta'ns les tarifes de grup.",
      t_k:"Tarifes", t_t:"Preu per classe, no per persona", t_s:"Esquí o snowboard · totes les edats · tots els nivells",
      t_1h:"1 hora", t_2h:"2 hores", al1:"alumne", aln:"alumnes", pp:"{x} € per persona",
      t_av:"Reserva amb antelació, sobretot els dies de més afluència:",
      d1:"Nadal", d2:"Cap d'any", d3:"Reis", d4:"Carnaval", d5:"Setmana Santa",
      r_k:"Contacte", r_t:"Vine a esquiar i a surfejar amb nosaltres",
      r_p:"Explica'ns què busques i et confirmem la classe per WhatsApp o per telèfon.",
      r_tel:"Telèfon i WhatsApp", r_mail:"Correu", r_lloc:"On som", r_soc:"També pots reservar a",
      f_t:"Demana la teva classe", f_nom:"Nom", f_dia:"Dia", f_hora:"Hora preferida", f_esp:"Esport", f_e1:"Esquí",
      f_dur:"Durada", f_al:"Alumnes", f_niv:"Nivell i edats", f_niv_ph:"Ex.: dos nens de 6 i 8 anys, primera vegada",
      f_tot:"Preu orientatiu", f_env:"Enviar per WhatsApp", f_err:"Posa el teu nom i el dia, si us plau.",
      p_txt:"Classes d'esquí i snowboard a Espot Esquí des de 1980.", p_leg:"Textos legals",
      msg:"Hola! Voldria reservar una classe.\n\nNom: {nom}\nDia: {dia} a les {hora}\nEsport: {esp}\nDurada: {dur}\nAlumnes: {al}\nNivell/edats: {niv}\nPreu orientatiu: {preu} €",
      title:"Escola Esquí Espot · Classes d'esquí i snowboard des de 1980"
    }
  };
  const PREUS = {1:[58,63,68,71], 2:[105,110,115,120]};
  let lang = new URLSearchParams(location.search).get("lang") || (() => { try { return localStorage.getItem("eee-lang"); } catch { return null; } })() || "es";
  if (!T[lang]) lang = "es";
  let hores = 1;

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  function posaIdioma(l) {
    lang = l;
    document.documentElement.lang = l;
    $$("[data-i]").forEach(el => { const v = T[l][el.dataset.i]; if (v != null) el.innerHTML = v; });
    $$("[data-ph]").forEach(el => el.placeholder = T[l][el.dataset.ph]);
    $$(".idioma button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
    document.title = T[l].title;
    try { localStorage.setItem("eee-lang", l); } catch {}
    pintaPreus(false); total();
  }
  $$(".idioma button").forEach(b => b.addEventListener("click", () => posaIdioma(b.dataset.lang)));

  // tarifes
  const durada = $(".durada");
  function pintaPreus(anima) {
    $$(".preu").forEach((p, i) => {
      const x = $(".preu-x", p), v = PREUS[hores][i];
      x.textContent = v;
      $(".preu-pp", p).textContent = i ? T[lang].pp.replace("{x}", (v / (i + 1)).toFixed(v % (i + 1) ? 2 : 0).replace(".", ",")) : "";
      if (anima) { x.classList.remove("canvia"); void x.offsetWidth; x.classList.add("canvia"); }
    });
  }
  $$(".durada button").forEach(b => b.addEventListener("click", () => {
    hores = +b.dataset.h;
    durada.dataset.h = hores;
    $$(".durada button").forEach(o => o.setAttribute("aria-selected", o === b));
    pintaPreus(true);
  }));

  // formulari
  const form = $("#form");
  const dia = form.dia;
  const avui = new Date(); avui.setMinutes(avui.getMinutes() - avui.getTimezoneOffset());
  dia.min = avui.toISOString().slice(0, 10);
  function preu() { return PREUS[form.dur.value][form.al.value - 1]; }
  function total() { $("#total").textContent = preu() + " €"; }
  form.addEventListener("change", total);
  form.addEventListener("submit", e => {
    e.preventDefault();
    const err = $("#err");
    if (!form.nom.value.trim() || !dia.value) { err.hidden = false; (form.nom.value.trim() ? dia : form.nom).focus(); return; }
    err.hidden = true;
    const d = new Date(dia.value + "T12:00").toLocaleDateString(lang === "ca" ? "ca-ES" : "es-ES", { weekday: "long", day: "numeric", month: "long" });
    const txt = T[lang].msg
      .replace("{nom}", form.nom.value.trim()).replace("{dia}", d).replace("{hora}", form.hora.value)
      .replace("{esp}", form.esport.value === "snow" ? "Snowboard" : T[lang].f_e1)
      .replace("{dur}", form.dur.value === "2" ? T[lang].t_2h : T[lang].t_1h)
      .replace("{al}", form.al.value).replace("{niv}", form.nivell.value.trim() || "-").replace("{preu}", preu());
    const a = document.createElement("a"); a.href = "https://wa.me/34689438947?text=" + encodeURIComponent(txt); a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove();
  });

  // capçalera
  const top = $(".top");
  const onScroll = () => top.classList.toggle("solid", scrollY > 60);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const ham = $(".hamburguesa"), menu = $(".menu");
  const tanca = () => { menu.classList.remove("obert"); top.classList.remove("menu-obert"); ham.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; };
  ham.addEventListener("click", () => {
    const o = !menu.classList.contains("obert");
    menu.classList.toggle("obert", o); top.classList.toggle("menu-obert", o);
    ham.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : "";
  });
  $$(".menu a").forEach(a => a.addEventListener("click", tanca));
  addEventListener("keydown", e => { if (e.key === "Escape") tanca(); });

  // galeria infinita
  const pista = $(".galeria-pista");
  $$("img", pista).forEach(img => { const c = img.cloneNode(); c.alt = ""; c.setAttribute("aria-hidden", "true"); pista.appendChild(c); });

  // aparicions
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vist"); io.unobserve(e.target); } }), { threshold: .15, rootMargin: "0px 0px -40px 0px" });
  $$(".revela").forEach(el => io.observe(el));

  $("#any").textContent = new Date().getFullYear();
  posaIdioma(lang);
})();
