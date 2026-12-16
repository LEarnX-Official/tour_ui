/* =========================================================================
   Panch Kedar Tour & Travels — site behaviour
   ========================================================================= */
(function () {
  if (/[?&]static\b/.test(location.search)) document.documentElement.classList.add("static");
  const S = window.SITE, P = window.PACKAGES, C = window.CATEGORIES, POL = window.POLICIES, PH = window.PHOTOS || {};
  const photos = id => PH[id] || [];
  const CR = window.PHOTO_CREDITS || {};
  const creditsFor = id => {
    const list = photos(id).filter(f => CR[f]).map(f => {
      const c = CR[f];
      const lic = c.licenseUrl ? `<a href="${c.licenseUrl}" target="_blank" rel="noopener">${esc(c.license)}</a>` : esc(c.license);
      return `<a href="${c.source}" target="_blank" rel="noopener">${esc(c.title)}</a> by ${esc(c.author)} (${lic})`;
    });
    return list.length ? `<p class="m-credits">Photo credits, via Wikimedia Commons: ${list.join(" · ")}</p>` : "";
  };
  const artFor = (p, eager) => {
    const ph = photos(p.id);
    return ph.length
      ? `<img class="photo" src="${ph[0]}" alt="${esc(p.title)}" ${eager || document.documentElement.classList.contains("static") ? "" : 'loading="lazy"'} decoding="async" onerror="this.outerHTML=landscapeSVG('${p.art}','${p.id}')">`
      : landscapeSVG(p.art, p.id);
  };
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const inr = n => "₹" + Number(n).toLocaleString("en-IN");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const icon = (id, cls = "") => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const waURL = msg => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;

  /* ---------------- WhatsApp links ---------------- */
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-wa]");
    if (!a) return;
    e.preventDefault();
    window.open(waURL(a.dataset.wa), "_blank", "noopener");
  });

  /* ---------------- Nav ---------------- */
  const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks");
  const onScroll = () => nav.classList.toggle("is-solid", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", false); } });

  /* ---------------- Hero ---------------- */
  heroStars($("#heroStars"));
  heroRidges($("#heroRidges"));
  $("#statCount").textContent = P.length;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    const ridges = $$(".ridge"), sun = $(".hero__sun");
    let ticking = false;
    addEventListener("scroll", () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const y = scrollY;
        if (y < innerHeight * 1.2) {
          ridges.forEach(r => r.style.transform = `translate3d(0,${y * r.dataset.depth * 0.6}px,0)`);
          sun.style.transform = `translate3d(-50%,${y * 0.45}px,0)`;
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------------- Trust strip ---------------- */
  const trustItems = [
    `GSTIN <b>${S.gst.number}</b>`,
    `MSME / Udyam <b>${S.msme.number}</b>`,
    `Registered in <b>${S.gst.state}</b>`,
    `<b>${S.gst.constitution}</b> · ${esc(S.gst.legalName)}`,
    `<b>24×7</b> trip support`,
    `<b>Transparent</b> pricing`
  ].map(t => `<span>${icon("i-shield")}${t}</span>`).join("");
  $("#trustRow").innerHTML = trustItems + trustItems;

  /* ---------------- Panch Kedar altitude chart ---------------- */
  const kedars = [
    { n: "Kalpeshwar", f: "Jata (hair)", a: 2100, d: "Day 2" },
    { n: "Rudranath", f: "Mukha (face)", a: 3550, d: "Day 4" },
    { n: "Tungnath", f: "Bahu (arms)", a: 3500, d: "Day 6" },
    { n: "Madhmaheshwar", f: "Nabhi (navel)", a: 3200, d: "Day 8" },
    { n: "Kedarnath", f: "Prishtha (hump)", a: 3600, d: "Day 10" }
  ];
  const maxA = 3800, minA = 1200;
  $("#kedarChart").innerHTML = `
    <svg class="kedar__line" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="kl" x1="0" x2="1"><stop offset="0" stop-color="#d9ad5b" stop-opacity=".3"/><stop offset=".5" stop-color="#f3d58e"/><stop offset="1" stop-color="#d9ad5b" stop-opacity=".3"/></linearGradient>
      <linearGradient id="kf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9ad5b" stop-opacity=".22"/><stop offset="1" stop-color="#d9ad5b" stop-opacity="0"/></linearGradient></defs>
      ${(() => {
        const pts = kedars.map((k, i) => [100 + i * 200, 290 - ((k.a - minA) / (maxA - minA)) * 260]);
        let d = `M0 290 L${pts[0][0] - 100} 280`;
        pts.forEach(([x, y], i) => { d += ` L${x} ${y}`; if (i < pts.length - 1) d += ` L${x + 100} ${Math.max(y, pts[i + 1][1]) + 70}`; });
        d += ` L1000 280 L1000 290`;
        return `<path d="${d} Z" fill="url(#kf)"/><path d="${d}" fill="none" stroke="url(#kl)" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
      })()}
    </svg>
    <ol class="kedar__peaks">
      ${kedars.map((k, i) => `
        <li style="--h:${((k.a - minA) / (maxA - minA)).toFixed(3)}">
          <span class="kedar__pin"></span>
          <span class="kedar__alt">${k.a.toLocaleString("en-IN")} m</span>
          <h3>${k.n}</h3>
          <p>${k.f}</p>
          <small>${k.d}</small>
        </li>`).join("")}
    </ol>`;

  /* ---------------- Journey grid ---------------- */
  const grid = $("#grid"), filters = $("#filters");
  filters.innerHTML = C.map((c, i) => {
    const n = c.id === "all" ? P.length : P.filter(p => p.cats.includes(c.id)).length;
    return `<button role="tab" aria-selected="${i === 0}" data-cat="${c.id}">${c.label}<span>${n}</span></button>`;
  }).join("");

  const catLabel = id => (C.find(c => c.id === id) || {}).label || id;
  function card(p) {
    return `
    <article class="card" data-cats="${p.cats.join(" ")}" tabindex="0" data-open="${p.id}" aria-label="${esc(p.title)} — view itinerary">
      <div class="card__art">${artFor(p)}
        <span class="card__dur">${p.duration}</span>
        ${p.featured ? `<span class="card__flag">Popular</span>` : ""}
        <span class="card__region">${icon("i-pin")}${p.region}</span>
      </div>
      <div class="card__body">
        <p class="card__cat">${p.cats.slice(0, 2).map(catLabel).join(" · ")}</p>
        <h3>${p.title}</h3>
        <p class="card__sub">${p.subtitle}</p>
        <ul class="card__tags">${p.highlights.slice(0, 3).map(h => `<li>${h}</li>`).join("")}</ul>
        <div class="card__foot">
          <div class="card__price">${p.price ? `<small>from</small><strong>${inr(p.price)}</strong><small>/ person</small>` : `<strong class="ask">Price on request</strong>`}</div>
          <span class="card__go">Itinerary <span aria-hidden="true">→</span></span>
        </div>
      </div>
    </article>`;
  }
  grid.innerHTML = P.map(card).join("");

  filters.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", filters).forEach(x => x.setAttribute("aria-selected", x === b));
    const cat = b.dataset.cat;
    $$(".card", grid).forEach((c, i) => {
      const show = cat === "all" || c.dataset.cats.split(" ").includes(cat);
      c.hidden = !show;
      if (show && !reduce) { c.style.animation = "none"; c.offsetHeight; c.style.animation = `cardIn .5s ${i * 0.03}s both`; }
    });
  });

  /* ---------------- Modal ---------------- */
  const modal = $("#modal"), body = $("#modalBody");
  function openPkg(id, push = true) {
    const p = P.find(x => x.id === id); if (!p) return;
    const waMsg = `Hi Panch Kedar Tour & Travels, I'm interested in "${p.title}" (${p.duration}). Please share available dates and the final price.`;
    const priceRows = p.priceTable
      ? p.priceTable.map(([l, v]) => `<tr><td>${l}</td><td>${typeof v === "number" ? inr(v) : v}</td></tr>`).join("")
      : (p.price ? `<tr><td>Per person</td><td>${inr(p.price)}</td></tr>` : `<tr><td colspan="2">Price on request — depends on dates, group size and hotel category.</td></tr>`);
    body.innerHTML = `
      <header class="m-hero">
        <div class="m-hero__art">${artFor(p, true)}</div>
        <button class="m-close" data-close aria-label="Close">${icon("i-x")}</button>
        <div class="m-hero__txt">
          <p class="m-kicker">${p.region} · ${p.duration}</p>
          <h2 id="mTitle">${p.title}</h2>
          <p>${p.subtitle}</p>
        </div>
      </header>
      <div class="m-content">
        <p class="m-route"><b>Route</b> ${p.route}</p>
        <dl class="m-facts">${Object.entries(p.facts).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
        <ul class="m-high">${p.highlights.map(h => `<li>✦ ${h}</li>`).join("")}</ul>

        ${photos(p.id).length > 1 ? `
        <h3 class="m-h">Glimpses</h3>
        <div class="m-gallery" data-n="${photos(p.id).length - 1}">${photos(p.id).slice(1).map((src, i) => `<button class="m-shot" data-lightbox="${p.id}" data-idx="${i + 1}" aria-label="View photo ${i + 1}"><img src="${src}" alt="" loading="lazy" decoding="async"></button>`).join("")}</div>
        <p class="m-fine">Photos are for representation only.</p>` : ""}
        ${creditsFor(p.id)}

        <h3 class="m-h">Day-by-day itinerary</h3>
        <ol class="timeline">
          ${p.days.map((d, i) => `
            <li>
              <span class="tl-day">Day ${String(i + 1).padStart(2, "0")}</span>
              <div class="tl-card">
                <h4>${d.t}</h4>
                ${d.m ? `<p class="tl-meta">${d.m}</p>` : ""}
                <ul>${d.p.map(x => `<li>${x}</li>`).join("")}</ul>
              </div>
            </li>`).join("")}
        </ol>

        <div class="m-cols">
          <section class="incl"><h3 class="m-h">${icon("i-check")} Inclusions</h3><ul>${p.inc.map(x => `<li>${icon("i-check")}${x}</li>`).join("")}</ul></section>
          <section class="excl"><h3 class="m-h">${icon("i-x")} Exclusions</h3><ul>${p.exc.map(x => `<li>${icon("i-x")}${x}</li>`).join("")}</ul></section>
        </div>

        <h3 class="m-h">Package cost${p.priceNote ? ` <small>· ${p.priceNote}</small>` : ""}</h3>
        <table class="m-price"><tbody>${priceRows}</tbody></table>
        <p class="m-fine">Prices are per person in INR. GST at 5% is extra unless stated. Rates may change with dates, hotel availability and group size, so we confirm the final price before booking.</p>

        ${p.notes && p.notes.length ? `<h3 class="m-h">Important notes</h3><ul class="m-notes">${p.notes.map(n => `<li>${n}</li>`).join("")}</ul>` : ""}

        <div class="m-policy">
          <p><b>Booking:</b> pay the advance by UPI or bank transfer, then share the screenshot on WhatsApp. The balance is due before departure.</p>
          <p><b>Cancellation:</b> 30+ days: 75% refund · 15–29 days: 50% · 7–14 days: 25% · under 7 days: no refund. <a href="#policies" data-close>Read the full terms →</a></p>
        </div>
      </div>
      <footer class="m-bar">
        <div class="m-bar__price">${p.price ? `<small>from</small> <strong>${inr(p.price)}</strong><small>/ person</small>` : `<strong>Price on request</strong>`}</div>
        <div class="m-bar__btns">
          <button class="icon-btn" data-print aria-label="Print or save itinerary as PDF" title="Print / Save PDF">${icon("i-print")}</button>
          <button class="icon-btn" data-share="${p.id}" aria-label="Share itinerary" title="Share">${icon("i-share")}</button>
          <a href="#payment" class="btn btn--ghost-dark btn--sm" data-close>Pay advance</a>
          <a href="#" class="btn btn--gold btn--sm" data-wa="${esc(waMsg)}">${icon("i-wa", "wa-ic")} Enquire</a>
        </div>
      </footer>`;
    if (!modal.open) modal.showModal();
    body.scrollTop = 0;
    document.documentElement.classList.add("modal-open");
    if (push) history.replaceState(null, "", "#trip/" + p.id);
  }
  function closePkg() {
    if (modal.open) modal.close();
  }
  modal.addEventListener("close", () => {
    document.documentElement.classList.remove("modal-open");
    if (location.hash.startsWith("#trip/")) history.replaceState(null, "", location.pathname + location.search);
  });
  modal.addEventListener("click", e => {
    if (e.target === modal) return closePkg();
    const c = e.target.closest("[data-close]");
    if (c) {
      const href = c.getAttribute("href");
      closePkg();
      if (href && href.startsWith("#")) { e.preventDefault(); setTimeout(() => $(href).scrollIntoView({ behavior: "smooth" }), 50); }
      return;
    }
    const lb = e.target.closest("[data-lightbox]");
    if (lb) return openLightbox(photos(lb.dataset.lightbox), +lb.dataset.idx);
    if (e.target.closest("[data-print]")) window.print();
    const sh = e.target.closest("[data-share]");
    if (sh) {
      const url = location.origin + location.pathname + "#trip/" + sh.dataset.share;
      const p = P.find(x => x.id === sh.dataset.share);
      if (navigator.share) navigator.share({ title: p.title + " — Panch Kedar Tour & Travels", url }).catch(() => {});
      else copyText(url, "Link copied");
    }
  });
  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open]");
    if (o && !modal.contains(o)) openPkg(o.dataset.open);
  });
  grid.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".card")) { e.preventDefault(); openPkg(e.target.dataset.open); }
  });
  const fromHash = () => { const m = location.hash.match(/^#trip\/(.+)$/); if (m) openPkg(m[1], false); };
  addEventListener("hashchange", fromHash); fromHash();

  /* ---------------- Lightbox ---------------- */
  const lbox = document.createElement("div");
  lbox.className = "lightbox"; lbox.hidden = true;
  lbox.innerHTML = `<button class="lb-close" aria-label="Close">${icon("i-x")}</button><button class="lb-nav lb-prev" aria-label="Previous">‹</button><img alt=""><button class="lb-nav lb-next" aria-label="Next">›</button>`;
  modal.appendChild(lbox);
  let lbList = [], lbIdx = 0;
  const lbShow = () => { lbox.querySelector("img").src = lbList[lbIdx]; };
  function openLightbox(list, idx) { lbList = list; lbIdx = idx; lbShow(); lbox.hidden = false; }
  lbox.addEventListener("click", e => {
    e.stopPropagation();
    if (e.target.closest(".lb-prev")) { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; return lbShow(); }
    if (e.target.closest(".lb-next")) { lbIdx = (lbIdx + 1) % lbList.length; return lbShow(); }
    if (!e.target.matches("img")) lbox.hidden = true;
  });
  modal.addEventListener("keydown", e => {
    if (lbox.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); lbox.hidden = true; }
    if (e.key === "ArrowRight") { lbIdx = (lbIdx + 1) % lbList.length; lbShow(); }
    if (e.key === "ArrowLeft") { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; lbShow(); }
  });
  modal.addEventListener("close", () => { lbox.hidden = true; });

  /* ---------------- Credentials ---------------- */
  $("#gstNum").textContent = S.gst.number;
  $("#gstDl").innerHTML = [
    ["Trade name", S.gst.tradeName], ["Legal name", S.gst.legalName], ["Constitution", S.gst.constitution],
    ["Registration type", S.gst.type], ["Valid from", S.gst.validFrom], ["State", S.gst.state]
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
  $("#gstLink").href = S.gst.certificate;
  $("#msmeNum").textContent = S.msme.number;
  $("#msmeDl").innerHTML = [
    ["Enterprise name", S.gst.tradeName], ["Enterprise type", S.msme.category], ["Major activity", S.msme.activity], ["Udyam registered", S.msme.registeredOn]
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
  if (S.msme.certificate) { $("#msmeLink").href = S.msme.certificate; $("#msmeLink").hidden = false; }

  /* ---------------- Payment ---------------- */
  const pay = S.payment, qrBox = $("#qrBox");
  const upiLink = pay.upiId ? `upi://pay?pa=${encodeURIComponent(pay.upiId)}&pn=${encodeURIComponent(pay.payeeName)}&cu=INR` : "";
  const qrReady = !!(pay.upiId || pay.qrImage);
  $("#upiText").textContent = pay.upiId;
  if (!pay.upiId) $(".qr__upi").hidden = true;
  if (!qrReady) $(".qr__scan").textContent = "UPI payments coming soon";
  if (!qrReady) $("#payment .section__sub").textContent = "Pay the advance by bank transfer (NEFT / IMPS / RTGS), then send the screenshot on WhatsApp to confirm your seat. UPI QR payments are coming soon.";
  $("#payeeCheck").textContent = pay.bank.accountName;
  $("#payApps").innerHTML = pay.apps.map(a => `<span>${a}</span>`).join("");
  if (upiLink) { const d = $("#upiDeeplink"); d.href = upiLink; d.hidden = false; }

  function renderQR() {
    if (pay.qrImage) { qrBox.innerHTML = `<img src="${pay.qrImage}" alt="UPI payment QR code for ${esc(pay.payeeName)}">`; return; }
    if (!pay.upiId) {
      qrBox.classList.add("is-pending");
      qrBox.innerHTML = `<div class="qr__pending"><span class="qr__soon">Coming soon</span><b>UPI QR code</b><span>Until then, please pay by bank transfer using the HDFC account details.</span></div>`;
      return;
    }
    if (typeof qrcode !== "function") { qrBox.innerHTML = `<div class="qr__pending"><b>${esc(pay.upiId)}</b><span>Pay to this UPI ID from any app</span></div>`; return; }
    const q = qrcode(0, "M"); q.addData(upiLink); q.make();
    qrBox.innerHTML = q.createSvgTag({ cellSize: 6, margin: 0, scalable: true }) + `<img class="qr__logo" src="assets/logo.jpg" alt="">`;
  }
  if (document.readyState === "complete") renderQR(); else addEventListener("load", renderQR);

  const b = pay.bank;
  $("#bankDl").innerHTML = [
    ["Account name", b.accountName], ["Bank", b.bankName], ["Branch", b.branch],
    ["Account number", b.accountNumber, 1], ["IFSC code", b.ifsc, 1]
  ].filter(([, v]) => v).map(([k, v, c], i) => `<div><dt>${k}</dt><dd><span id="bk${i}">${esc(v)}</span>${c ? `<button class="copy" data-copy-from="bk${i}" aria-label="Copy ${k}">${icon("i-copy")}</button>` : ""}</dd></div>`).join("");

  /* ---------------- Copy + toast ---------------- */
  const toast = $("#toast"); let tt;
  function showToast(msg) { toast.textContent = msg; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 1800); }
  function copyText(t, msg = "Copied") {
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => showToast(msg), () => {
      const ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); showToast(msg); } catch (e) {} ta.remove();
    });
  }
  document.addEventListener("click", e => {
    const c = e.target.closest("[data-copy-from]"); if (!c) return;
    copyText($("#" + c.dataset.copyFrom).textContent.trim(), "Copied to clipboard");
  });

  /* ---------------- Policies ---------------- */
  $("#t-terms").innerHTML = `<ol class="pol-list">${POL.terms.map(t => `<li>${t}</li>`).join("")}</ol>`;
  $("#t-booking").innerHTML = `<ol class="pol-steps">${POL.booking.map(t => `<li>${t}</li>`).join("")}</ol>`;
  $("#t-cancel").innerHTML = `
    <table class="pol-table"><thead><tr><th>When you cancel</th><th>Refund</th></tr></thead>
      <tbody>${POL.cancellation.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</tbody></table>
    <ul class="pol-list pol-list--dots">${POL.cancellationNotes.map(t => `<li>${t}</li>`).join("")}</ul>`;
  $("#t-carry").innerHTML = `
    <div class="pol-carry"><div><h4>Packing list</h4><ul class="pol-list pol-list--check">${POL.carry.map(t => `<li>${icon("i-check")}${t}</li>`).join("")}</ul></div>
    <div><h4>High-altitude tips</h4><ul class="pol-list pol-list--dots">${POL.altitude.map(t => `<li>${t}</li>`).join("")}</ul></div></div>`;
  $$(".tabs [role=tab]").forEach(t => t.addEventListener("click", () => {
    $$(".tabs [role=tab]").forEach(x => x.setAttribute("aria-selected", x === t));
    $$(".tabpanel").forEach(p => p.hidden = p.id !== t.dataset.tab);
  }));

  /* ---------------- Contact ---------------- */
  const tel = S.phone.replace(/[^\d+]/g, "");
  $("#contactList").innerHTML = `
    <li>${icon("i-phone")}<div><small>Call / WhatsApp</small><a href="tel:${tel}">${S.phone}</a></div></li>
    ${(S.morePhones || []).length ? `<li>${icon("i-phone")}<div><small>Also call</small><span>${S.morePhones.map(n => `<a href="tel:${n.replace(/[^\d+]/g, "")}">${n}</a>`).join(" · ")}</span></div></li>` : ""}
    <li>${icon("i-mail")}<div><small>Email</small><a href="mailto:${S.email}">${S.email}</a></div></li>
    <li>${icon("i-pin")}<div><small>Office</small><span>${S.address.join(", ")}</span></div></li>`;
  $("#socials").innerHTML = `
    <a href="${S.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon("i-fb")}<span>Panch Kedar Tour and Travels</span></a>
    <a href="${S.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon("i-ig")}<span>@panchkedartravels</span></a>
    <a href="${S.threads}" target="_blank" rel="noopener" aria-label="Threads">${icon("i-threads")}<span>Threads</span></a>`;
  $("#fPkg").innerHTML = `<option value="">Not sure yet — help me choose</option>` + P.map(p => `<option>${p.title} (${p.duration})</option>`).join("") + `<option>Custom / private trip</option>`;

  $("#enquiry").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target, note = $("#formNote");
    const name = f.name.value.trim(), phone = f.phone.value.trim();
    if (!name || phone.replace(/\D/g, "").length < 10) {
      note.textContent = "Please enter your name and a 10-digit mobile number."; note.className = "form-note err";
      (!name ? f.name : f.phone).focus(); return;
    }
    const month = f.date.value ? new Date(f.date.value + "-01").toLocaleString("en-IN", { month: "long", year: "numeric" }) : "Flexible";
    const msg = `Namaste Panch Kedar Tour & Travels!\n\nName: ${name}\nMobile: ${phone}\nJourney: ${f.pkg.value || "Need suggestions"}\nTravel month: ${month}\nTravellers: ${f.pax.value || "-"}` + (f.msg.value.trim() ? `\nMessage: ${f.msg.value.trim()}` : "");
    window.open(waURL(msg), "_blank", "noopener");
    note.textContent = "Opening WhatsApp… we'll reply shortly."; note.className = "form-note ok";
  });

  /* ---------------- Footer ---------------- */
  $("#footerPkgs").innerHTML = P.filter(p => p.featured).map(p => `<li><a href="#trip/${p.id}">${p.title}</a></li>`).join("");
  $("#footerAddr").innerHTML = S.address.join("<br>");
  $("#footerReg").innerHTML = `GSTIN: ${S.gst.number}<br>Udyam: ${S.msme.number}`;
  $("#yr").textContent = new Date().getFullYear();

  /* ---------------- Reveal on scroll ---------------- */
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  } else $$(".reveal").forEach(el => el.classList.add("in"));
})();
