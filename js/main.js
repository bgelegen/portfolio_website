/* Etkileşimler: içerik çizimi, dil, tema, menü ve teklif formu */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { projects, experiences, skills } = window.PORTFOLIO;
  const EN = window.I18N_EN;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* gizli mod */ } },
  };
  let lang = store.get("lang") === "en" ? "en" : "tr";

  /* ---------- Sabit metinler: Türkçe HTML'den okunup saklanır ---------- */
  const TR = { "meta.title": document.title };
  const ATTRS = [["i18nLabel", "aria-label", "[data-i18n-label]"], ["i18nAlt", "alt", "[data-i18n-alt]"]];
  $$("[data-i18n]").forEach((el) => { TR[el.dataset.i18n] = el.textContent; });
  ATTRS.forEach(([d, a, sel]) => $$(sel).forEach((el) => { TR[el.dataset[d]] = el.getAttribute(a); }));
  Object.assign(TR, { "p.problem": "İhtiyaç", "p.role": "Yaptığım iş", "p.result": "Sonuç", "p.details": "Teknik ayrıntılar" });
  const ui = (k) => (lang === "en" && EN[k]) || TR[k] || k;

  /* ---------- İçerik çizimi ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const x = (v) => esc(typeof v === "string" ? v : v[lang]);
  const list = (items) => items.map((i) => `<li>${x(i)}</li>`).join("");
  const tools = (items) => `<ul class="tools">${list(items)}</ul>`;
  const details = (p) => `<details><summary>${ui("p.details")}</summary><ul class="points">${list(p.highlights)}</ul></details>`;
  const link = (p) => (p.link ? `<a class="link" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">${x(p.linkLabel)}</a>` : "");

  function render() {
    $("#projects-lead").innerHTML = projects.filter((p) => p.lead).map((p) => `
      <article class="case" id="${p.id}">
        <div class="case__text">
          <h3>${x(p.title)}</h3>
          <p class="date">${x(p.period)}</p>
          <dl>
            ${["problem", "role", "result"].map((k) => `<div><dt>${ui("p." + k)}</dt><dd>${x(p[k])}</dd></div>`).join("")}
          </dl>
          ${link(p)}
        </div>
        <div>
          <div class="frame"><img src="${p.image}" width="${p.width}" height="${p.height}" alt="${x(p.alt)}" loading="lazy" decoding="async" /></div>
          ${tools(p.tech)}
          ${details(p)}
        </div>
      </article>`).join("");

    $("#projects-more").innerHTML = projects.filter((p) => !p.lead).map((p) => `
      <article class="card" id="${p.id}">
        <img src="${p.image}" width="640" height="320" alt="" loading="lazy" decoding="async" />
        <h4>${x(p.title)}</h4>
        <p class="date">${x(p.period)}</p>
        <p>${x(p.summary)}</p>
        ${tools(p.tech)}
        ${details(p)}
        ${link(p)}
      </article>`).join("");

    $("#exp-list").innerHTML = experiences.map((e) => `
      <article class="org">
        <div class="org__head">
          ${e.logo ? `<img src="${e.logo}" width="44" height="44" alt="" loading="lazy" decoding="async"${e.mono ? ' class="mono"' : ""} />` : ""}
          <div><h3>${x(e.org)}</h3><p>${x(e.about)}</p></div>
        </div>
        <div>${e.roles.map((r) => `
          <div class="role${r.current ? " is-current" : ""}">
            <div class="role__top"><h4>${x(r.role)}</h4><p class="date">${x(r.period)}</p></div>
            <p>${x(r.desc)}</p>
            <ul class="points">${list(r.points)}</ul>
          </div>`).join("")}
        </div>
      </article>`).join("");

    $("#skill-list").innerHTML = skills.map((s) => `
      <div class="skill"><svg aria-hidden="true"><use href="#i-${s.icon}"/></svg><h3>${x(s.title)}</h3><p>${x(s.desc)}</p>${tools(s.tools)}</div>`).join("");
  }

  /* ---------- Dil ---------- */
  const langBtn = $("#lang");
  function applyLang() {
    document.documentElement.lang = lang;
    document.title = ui("meta.title");
    $$("[data-i18n]").forEach((el) => { el.textContent = ui(el.dataset.i18n); });
    ATTRS.forEach(([d, a, sel]) => $$(sel).forEach((el) => el.setAttribute(a, ui(el.dataset[d]))));
    langBtn.textContent = lang === "en" ? "TR" : "EN";
    langBtn.setAttribute("aria-label", lang === "en" ? EN["lang.label"] : "Switch to English");
    clearForm();
    render();
  }
  langBtn.addEventListener("click", () => {
    lang = lang === "en" ? "tr" : "en";
    store.set("lang", lang);
    applyLang();
  });

  /* ---------- Tema ---------- */
  $("#theme").addEventListener("click", () => {
    const root = document.documentElement;
    const dark = root.dataset.theme !== "dark";
    if (dark) root.dataset.theme = "dark"; else delete root.dataset.theme;
    store.set("site-theme", dark ? "dark" : "light");
  });

  /* ---------- Mobil menü ---------- */
  const burger = $("#burger"), menu = $("#menu");
  const setMenu = (open) => { menu.classList.toggle("is-open", open); burger.setAttribute("aria-expanded", String(open)); };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); burger.focus(); }
  });

  /* ---------- Sayfa içi bağlantılar: adres çubuğuna # eklenmez ---------- */
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    const el = a && document.getElementById(a.hash.slice(1));
    if (!el || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    el.tabIndex = -1;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth" });
  });

  /* ---------- Menüde bulunulan bölümü işaretle ---------- */
  const links = $$("a", menu);
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    const a = links.find((l) => l.hash === "#" + e.target.id);
    if (a) a.classList.toggle("is-here", e.isIntersecting);
  }), { rootMargin: "-45% 0px -54%" });
  $$("main section[id]").forEach((s) => spy.observe(s));

  /* ---------- Teklif formu ---------- */
  const form = $("#offer-form"), submit = $("#f-submit"), status = $("#f-status");
  const LIMIT = { minFill: 3e3, cooldown: 60e3, perHour: 5, perDay: 15 };
  const HISTORY = "contact-history-v1";
  const MSG = {
    tr: {
      name: "Lütfen adınızı yazın.", email: "Geçerli bir e-posta adresi yazın. Örnek: ad@sirket.com", message: "Lütfen kısa bir mesaj yazın.",
      fast: "Form çok hızlı gönderildi. Birkaç saniye sonra tekrar deneyin.",
      wait: (s) => `Yeni bir mesaj göndermek için ${s} saniye bekleyin.`,
      limit: "Mesaj sınırına ulaştınız. Bana e-posta ile de ulaşabilirsiniz: batuhangelegen44@gmail.com",
      sending: "Gönderiliyor", ok: "Teklifiniz bana ulaştı. En kısa sürede dönüş yapacağım.",
      fail: "Mesaj gönderilemedi. Tekrar deneyin veya doğrudan yazın: batuhangelegen44@gmail.com",
    },
    en: {
      name: "Please enter your name.", email: "Enter a valid email address. Example: name@company.com", message: "Please write a short message.",
      fast: "The form was sent too quickly. Try again in a few seconds.",
      wait: (s) => `Please wait ${s} seconds before sending another message.`,
      limit: "You have reached the message limit. You can also email me: batuhangelegen44@gmail.com",
      sending: "Sending", ok: "Your offer has reached me. I will get back to you as soon as possible.",
      fail: "The message could not be sent. Try again or write directly: batuhangelegen44@gmail.com",
    },
  };
  const checks = {
    name: (v) => v.length > 0,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
    message: (v) => v.length > 0,
  };
  let startedAt = 0;
  form.addEventListener("focusin", () => { startedAt = startedAt || Date.now(); });

  function setError(key, on) {
    const input = form.elements[key];
    if (on) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    $("#e-" + key).textContent = on ? MSG[lang][key] : "";
  }
  function say(text, kind) { status.textContent = text; status.dataset.kind = kind || ""; }
  function clearForm() { Object.keys(checks).forEach((k) => setError(k, false)); say(""); }
  form.addEventListener("input", (e) => { if (checks[e.target.name]) setError(e.target.name, false); });

  function history() {
    try {
      const h = JSON.parse(store.get(HISTORY) || "[]");
      return Array.isArray(h) ? h.filter((e) => e && e.t > Date.now() - 864e5) : [];
    } catch (e) { return []; }
  }
  function blocked() {
    const now = Date.now(), h = history(), last = h.length ? h[h.length - 1].t : 0;
    if (now - startedAt < LIMIT.minFill) return MSG[lang].fast;
    if (now - last < LIMIT.cooldown) return MSG[lang].wait(Math.ceil((LIMIT.cooldown - (now - last)) / 1000));
    if (h.length >= LIMIT.perDay || h.filter((e) => e.t > now - 36e5).length >= LIMIT.perHour) return MSG[lang].limit;
    return "";
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (submit.disabled) return;
    const val = (k) => form.elements[k].value.trim();
    const bad = Object.keys(checks).filter((k) => { const no = !checks[k](val(k)); setError(k, no); return no; });
    if (bad.length) { say(""); form.elements[bad[0]].focus(); return; }
    const why = blocked();
    if (why) { say(why, "error"); return; }

    const from = val("company") ? `${val("name")} (${val("company")})` : val("name");
    submit.disabled = true;
    say(MSG[lang].sending);
    try {
      const res = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: val("access_key"),
          botcheck: form.elements.botcheck.checked,
          from_name: "Portfolyo: " + from,
          subject: `[Portfolyo] ${val("type")} teklifi: ${from}`,
          replyto: val("email"),
          "Teklif türü": val("type"),
          "Ad soyad": val("name"),
          "Şirket veya kurum": val("company") || "Belirtilmedi",
          "E-posta": val("email"),
          "Mesaj": val("message"),
          "Tarih": new Date().toLocaleString("tr-TR", { dateStyle: "long", timeStyle: "short" }),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) !== "true") throw new Error(json.message || res.statusText);
      store.set(HISTORY, JSON.stringify([...history(), { t: Date.now() }]));
      form.reset();
      startedAt = 0;
      say(MSG[lang].ok, "ok");
    } catch (err) {
      say(MSG[lang].fail, "error");
    } finally {
      submit.disabled = false;
    }
  });

  $("#year").textContent = new Date().getFullYear();
  applyLang();
  // İçerik JS ile çizildiği için #projects gibi bağlantılarda konumu yeniden uygula
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); window.history.replaceState(null, "", location.pathname + location.search); }
})();
