(async () => {
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const J = (u) => fetch(u).then((r) => r.json());
  const [C, P, K] = await Promise.all([
    J("data/company.json"),
    J("data/products.json"),
    J("data/categories.json"),
  ]);
  const pg = document.body.dataset.page,
    rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const nav = [
    ["index.html", "Home"],
    ["about.html", "About"],
    ["products.html", "Products"],
    ["process.html", "Our Process"],
    ['certificate.html','Certificate'],
    ["contact.html", "Contact"],
  ];
  $("#hdr").innerHTML =
    `<div class="ann">Handmade macramé · crochet · beaded trims · crystal chandeliers — B2B enquiries welcome</div><header class="nav"><div class="wrap"><a class="brand" href="index.html"><img src="assets/images/logo/logo.webp" alt="${C.name} logo" width="46" height="46">${C.short}</a><button class="burger" aria-label="Toggle menu" aria-expanded="false">☰</button><nav class="links" aria-label="Main">${nav.map((n) => `<a href="${n[0]}" class="${pg === n[0].split(".")[0] || (pg === "product" && n[0] === "products.html") ? "on" : ""}">${n[1]}</a>`).join("")}</nav></div></header>`;
  const hd = $("header.nav"),
    bg = $(".burger"),
    lk = $(".links");
  bg.onclick = () => {
    const o = lk.classList.toggle("open");
    bg.setAttribute("aria-expanded", o);
  };
  addEventListener("scroll", () => hd.classList.toggle("sc", scrollY > 40), {
    passive: true,
  });
  $("#ftr").innerHTML =
    `<footer><div class="wrap"><div class="cols"><div><a class="brand" href="index.html"><img src="assets/images/logo/logo.webp" alt="${C.name} logo" width="46" height="46">${C.short}</a><p>Handcrafted macramé, crochet, beaded trims and crystal chandeliers, presented for importers, wholesalers and bulk buyers.</p><span class="tag">● Handicraft Export Enterprise</span></div><div><h4>Navigation</h4>${nav.map((n) => `<a href="${n[0]}">${n[1]}</a>`).join("")}</div><div><h4>Product Categories</h4>${K.map((k) => `<a href="products.html?cat=${k.id}">${k.name}</a>`).join("")}</div><div><h4>Business Inquiries</h4><a href="contact.html">${C.email || "Enquire via the contact form"}</a>${C.phone ? `<a>${C.phone}</a>` : ""}${C.address ? `<p>${C.address}</p>` : ""}<a class="btn ghost" href="contact.html" style="margin-top:1rem">Send an enquiry</a></div></div><div class="bar"><span>${C.copyright}</span><img src="${C.badge}" alt="Member of Export 4 Trade India Private Limited" onerror="this.remove()"></div></div></footer>`;
  if (!rm && window.Lenis) {
    const l = new Lenis();
    gsap.ticker.add((t) => (l.raft ? 0 : l.raf(t * 1000)));
    gsap.ticker.lagSmoothing(0);
  }
  const CN = (id) => (K.find((k) => k.id === id) || {}).name;
  const card = (p) =>
    `<a class="pc" href="product.html?id=${p.id}" aria-label="${p.name} – view details"><div class="pim"><img src="${p.images[0]}" alt="${p.name}"><span class="pcat">${CN(p.category)}</span></div><div class="pb"><div><h3>${p.name}</h3><p>${p.shortDescription}</p></div><span class="go" aria-hidden="true">→</span></div></a>`;
  const LB = (() => {
    let it = [],
      i = 0,
      x0 = 0;
    const el = document.createElement("div");
    el.className = "lb";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "Image viewer");
    el.innerHTML =
      '<button class="x" aria-label="Close">×</button><button class="pv" aria-label="Previous">‹</button><img class="big" alt="" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"><button class="nx" aria-label="Next">›</button><div class="lt"></div>';
    document.body.append(el);
    const im = $(".big", el),
      lt = $(".lt", el);
    const show = (n) => {
      i = (n + it.length) % it.length;
      im.src = it[i].src;
      im.alt = it[i].alt || "";
      $$("img", lt).forEach((t, k) => t.classList.toggle("on", k === i));
    };
    const close = () => {
      el.classList.remove("on");
      document.body.style.overflow = "";
    };
    $(".x", el).onclick = close;
    $(".pv", el).onclick = () => show(i - 1);
    $(".nx", el).onclick = () => show(i + 1);
    el.onclick = (e) => {
      if (e.target === el) close();
    };
    lt.onclick = (e) => {
      const k = $$("img", lt).indexOf(e.target);
      if (k > -1) show(k);
    };
    addEventListener("keydown", (e) => {
      if (!el.classList.contains("on")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(i - 1);
      if (e.key === "ArrowRight") show(i + 1);
    });
    el.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), {
      passive: true,
    });
    el.addEventListener("touchend", (e) => {
      const d = e.changedTouches[0].clientX - x0;
      if (Math.abs(d) > 50) show(i + (d < 0 ? 1 : -1));
    });
    return {
      open(list, n) {
        it = list;
        lt.innerHTML =
          list.length > 1
            ? list.map((l) => `<img src="${l.src}" alt="">`).join("")
            : "";
        $$(".pv,.nx", el).forEach(
          (b) => (b.style.display = list.length > 1 ? "" : "none"),
        );
        el.classList.add("on");
        document.body.style.overflow = "hidden";
        show(n);
      },
    };
  })();
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-lb]");
    if (!a) return;
    const g = $$(`[data-lb="${a.dataset.lb}"]`);
    LB.open(
      g.map((x) => ({ src: x.src, alt: x.alt })),
      g.indexOf(a),
    );
  });
  const mos = (list) =>
    `<div class="mos">${list.map((s, n) => `<div class="${["w", "", "", "", "", "w"][n % 6]}"><img src="${s}" alt="${CN(P.find((p) => p.images.includes(s)).category)} – ${P.find((p) => p.images.includes(s)).name}" data-lb="m"></div>`).join("")}</div>`;
  if (pg === "home") {
    $("#cats").innerHTML = K.map(
      (k) =>
        `<a class="cc" href="products.html?cat=${k.id}"><img src="${k.cover}" alt="${k.name}" style="object-position:${k.pos}"><div><h3>${k.name}</h3><p>${k.desc}</p><span class="more">View collection →</span></div></a>`,
    ).join("");
    $("#feat").innerHTML = [
      "macrame-tote-bag",
      "crochet-capybara-bag",
      "mandala-hoop-hanging",
      "macrame-wall-shelf",
      "black-gold-block-chandelier",
      "gold-bugle-bead-fringe",
    ]
      .map((id) => card(P.find((p) => p.id === id)))
      .join("");
  }
  if (pg === "home" || pg === "about" || pg === "products") {
    const g = $("#gal");
    if (g) g.innerHTML = mos(JSON.parse(g.dataset.imgs));
  }
  if (pg === "about") {
    $("#acats").innerHTML = K.map(
      (k) =>
        `<a class="fc" href="products.html?cat=${k.id}"><b>✦</b><h3>${k.name}</h3><p>${k.desc}</p></a>`,
    ).join("");
  }
  if (pg === "products") {
    const f = $("#filters"),
      g = $("#pgrid"),
      s = $("#q"),
      ci = $("#cintro");
    let cat = new URLSearchParams(location.search).get("cat") || "all";
    f.innerHTML = [{ id: "all", name: "All" }, ...K]
      .map(
        (k) =>
          `<button class="chip" data-c="${k.id}" aria-pressed="false">${k.name}</button>`,
      )
      .join("");
    const draw = () => {
      const q = s.value.toLowerCase(),
        k = K.find((x) => x.id === cat);
      ci.innerHTML = k
        ? `<span class="eyebrow">Collection</span><h2>${k.name}</h2><p style="margin-top:1rem">${k.intro}</p>`
        : `<span class="eyebrow">The catalogue</span><h2>Six collections, one catalogue</h2><p style="margin-top:1rem">Choose a collection to see its story, or search across everything. Each product page has a gallery, features and a direct enquiry link.</p>`;
      const r = P.filter(
        (p) =>
          (cat === "all" || p.category === cat) &&
          (p.name + p.shortDescription + CN(p.category))
            .toLowerCase()
            .includes(q),
      );
      g.innerHTML = r.length
        ? r.map(card).join("")
        : "<p>No products match your search. Try another term or collection.</p>";
      $$(".chip", f).forEach((c) => {
        const o = c.dataset.c === cat;
        c.classList.toggle("on", o);
        c.setAttribute("aria-pressed", o);
      });
      if (window.gsap && !rm)
        gsap.from("#pgrid .pc", {
          opacity: 0.5,
          y: 24,
          stagger: 0.03,
          duration: 0.5,
          clearProps: "all",
        });
    };
    f.onclick = (e) => {
      if (e.target.dataset.c) {
        cat = e.target.dataset.c;
        history.replaceState(null, "", "?cat=" + cat);
        draw();
      }
    };
    s.oninput = draw;
    draw();
  }
  if (pg === "product") {
    const id = new URLSearchParams(location.search).get("id"),
      p = P.find((x) => x.id === id),
      b = $("#detail");
    if (!p) {
      b.innerHTML = `<section class="weave" style="min-height:60vh;display:grid;align-items:center"><div class="wrap"><span class="eyebrow">Product not found</span><h1 style="font-size:clamp(2.4rem,5vw,4rem)">This piece is not in the catalogue.</h1><p style="margin:1.2rem 0 2rem">The link may be outdated. Browse the full collection or send us an enquiry.</p><a class="btn" href="products.html">Browse catalogue</a> <a class="btn ghost" href="contact.html">Contact us</a></div></section><section class="alt"><div class="wrap"><h2 style="margin-bottom:2rem">You may like</h2><div class="pgrid">${P.slice(0, 3).map(card).join("")}</div></div></section>`;
    } else {
      document.title = `${p.name} | ${C.short}`;
      $("meta[name=description]").content = p.shortDescription;
      const k = K.find((x) => x.id === p.category),
        sp = Object.entries(p.specifications);
      const others = P.filter(
          (x) => x.category === p.category && x.id !== p.id,
        ),
        gi = [
          ...p.images,
          ...others.flatMap((x) => x.images),
          ...P.filter((x) => x.category !== p.category).flatMap(
            (x) => x.images,
          ),
        ].slice(0, 6);
      b.innerHTML = `<section style="padding:2.5rem 0 5rem"><div class="wrap"><p style="font-size:.85rem;margin-bottom:2rem"><a href="index.html">Home</a> / <a href="products.html">Products</a> / <a href="products.html?cat=${k.id}">${k.name}</a> / ${p.name}</p><div class="pd"><div class="gal"><div class="thumbs">${p.images.map((i, n) => `<img src="${i}" alt="${p.name} view ${n + 1}" class="${n ? "" : "on"}" tabindex="0">`).join("")}</div><div class="main"><img id="mi" src="${p.images[0]}" alt="${p.name}">${p.images.length > 1 ? '<button class="ar l" aria-label="Previous image">‹</button><button class="ar r" aria-label="Next image">›</button>' : ""}</div></div><div><span class="eyebrow">${k.name}</span><h1 style="font-size:clamp(2.2rem,4vw,3.4rem)">${p.name}</h1><p style="margin:1.2rem 0">${p.description}</p><ul class="ft">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul><div style="margin-top:2rem"><a class="btn" href="contact.html?product=${p.id}">Bulk enquiry</a> <a class="btn ghost" href="products.html?cat=${k.id}">More ${k.name}</a></div></div></div></div></section>
  <section class="alt"><div class="wrap split"><div><span class="eyebrow">Overview</span><h2>${p.name}</h2><p>${p.shortDescription}</p><p>${k.intro}</p></div><ul class="kv"><li><span>Collection</span>${k.name}</li>${sp.map(([a, v]) => `<li><span>${a}</span>${v}</li>`).join("")}<li><span>Colours &amp; variations</span>As shown; others on enquiry</li><li><span>Materials &amp; dimensions</span>Confirmed on enquiry</li><li><span>Quotation</span>On request</li></ul></div></section>
  <section><div class="wrap"><span class="eyebrow">Features</span><h2 style="margin-bottom:2rem">What defines this piece</h2><div class="feat">${p.features.map((f, n) => `<div class="fc"><b>${["✦", "❖", "◈"][n % 3]}</b><h3>${f}</h3><p>Visible in the catalogue photography and confirmed in detail when you enquire.</p></div>`).join("")}</div></div></section>
  <section class="alt"><div class="wrap"><span class="eyebrow">Gallery</span><h2 style="margin-bottom:2rem">The piece and its collection</h2>${mos(gi)}</div></section>
  <section class="dark weave"><div class="wrap" style="position:relative"><span class="eyebrow">Craftsmanship</span><h2 style="margin-bottom:1.2rem">How this collection is made</h2><p>${k.craft}</p></div></section>
  <section><div class="wrap"><h2 style="margin-bottom:2rem">Related products</h2><div class="pgrid">${(others.length ? others : P.filter((x) => x.id !== p.id)).slice(0, 3).map(card).join("")}</div></div></section>
  <section class="banner"><div class="wrap"><div><span class="eyebrow">Bulk enquiry</span><h2>Interested in ${p.name}?</h2><p>Tell us your quantity and market and we will respond to your business enquiry.</p><a class="btn" href="contact.html?product=${p.id}">Send enquiry</a></div><div class="arch"><img src="${p.images[0]}" alt="${p.name}"></div></div></section>`;
      const t = $$(".thumbs img"),
        mi = $("#mi");
      let cur = 0;
      const go = (n) => {
        cur = (n + p.images.length) % p.images.length;
        mi.style.opacity = 0;
        setTimeout(() => {
          mi.src = p.images[cur];
          mi.style.opacity = 1;
        }, 150);
        t.forEach((x, k) => x.classList.toggle("on", k === cur));
      };
      mi.style.transition = "opacity .3s";
      t.forEach((i, n) => {
        i.onclick = () => go(n);
        i.onkeydown = (e) => e.key === "Enter" && go(n);
      });
      $(".ar.l") &&
        (($(".ar.l").onclick = (e) => {
          e.stopPropagation();
          go(cur - 1);
        }),
        ($(".ar.r").onclick = (e) => {
          e.stopPropagation();
          go(cur + 1);
        }));
      $(".main").onclick = () =>
        LB.open(
          p.images.map((s) => ({ src: s, alt: p.name })),
          cur,
        );
    }
  }
  if (pg === "contact") {
    $$("[data-co]").forEach((el) => {
      const v = C[el.dataset.co];
      v ? ($("b", el).textContent = v) : el.remove();
    });
    const p = P.find(
      (x) => x.id === new URLSearchParams(location.search).get("product"),
    );
    if (p) {
      $('select[name="Enquiry For"]').value = "Product Enquiry";
      $("textarea[name=Message]").value =
        "I would like to enquire about: " + p.name + "\n\n";
    }
  }
  document.addEventListener("submit", async (e) => {
    const f = e.target.closest("form.enq");
    if (!f) return;
    e.preventDefault();
    const m = $(".msg", f),
      btn = $("button", f);
    if (!C.email) {
      m.className = "msg err";
      m.textContent =
        "The enquiry email has not been configured yet (data/company.json). Your message was not sent.";
      return;
    }
    if (f._honey.value) return;
    btn.disabled = true;
    btn.textContent = "Sending…";
    m.className = "msg";
    try {
      const r = await fetch("https://formsubmit.co/ajax/" + C.emailSecondary, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(f),
      });
      const d = await r.json();
      if (!r.ok || d.success === "false") throw 0;
      m.className = "msg ok";
      m.textContent = "Thank you — your enquiry has been sent.";
      f.reset();
    } catch {
      m.className = "msg err";
      m.textContent =
        "Sorry, sending failed. Please try again or email us directly.";
    }
    btn.disabled = false;
    btn.textContent = "Send enquiry";
  });
  if (window.gsap && window.ScrollTrigger && !rm) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".hero h1 span i", {
      y: 0,
      duration: 1.1,
      ease: "power4.out",
      stagger: 0.14,
      delay: 0.15,
    });
    gsap.from(".hero .stack img", {
      clipPath: "inset(0 0 100% 0)",
      duration: 1.3,
      ease: "power3.out",
      stagger: 0.2,
    });
    $$("[data-r]").forEach((el) =>
      gsap.from(el, {
        opacity: 0.4,
        y: 28,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%" },
      }),
    );
    $$("[data-clip]").forEach((el) => {
      el.style.overflow = "hidden";
      const i = $("img", el);
      if (i)
        gsap.from(i, {
          scale: 1.12,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
    });
    $$("[data-par]").forEach((el) =>
      gsap.to(el, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: { trigger: el, scrub: true },
      }),
    );
    const ln = $(".tl .line i");
    if (ln)
      gsap.to(ln, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: ".tl",
          start: "top 70%",
          end: "bottom 70%",
          scrub: true,
        },
      });
    addEventListener("load", () => ScrollTrigger.refresh());
    ScrollTrigger.refresh();
  } else $$(".hero h1 span i").forEach((i) => (i.style.transform = "none"));
})();
