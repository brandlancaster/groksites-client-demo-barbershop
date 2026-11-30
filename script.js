/* Kiln & Collar Barbers — fictional demo by Grok Sites */
(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  $$("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  const menu = $("#menu");
  const btn = $(".menu-btn");
  if (menu && btn) {
    btn.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        menu.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const els = $$(".reveal");
    if (els.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      els.forEach((el) => io.observe(el));
    } else {
      els.forEach((el) => el.classList.add("in"));
    }
  } else {
    $$(".reveal").forEach((el) => el.classList.add("in"));
  }

  function bindSampleForm(formId, msgId, message) {
    const form = document.getElementById(formId);
    const msg = document.getElementById(msgId);
    if (!form || !msg) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      msg.textContent = message;
      msg.classList.add("show");
      form.reset();
      msg.focus();
    });
  }

  bindSampleForm(
    "visit-form",
    "visit-form-msg",
    "Sample confirmation: nothing was sent. On a live site, this message would go to the shop by email."
  );

  /* Gallery lightbox */
  const shots = $$(".gallery button.shot");
  const box = $("#lightbox");
  if (shots.length && box) {
    const img = $("img", box);
    const cap = $("figcaption", box);
    const closeBtn = $(".lightbox-close", box);
    let index = 0;

    function show(i) {
      index = (i + shots.length) % shots.length;
      const btnShot = shots[index];
      const photo = $("img", btnShot);
      img.src = photo.currentSrc || photo.src;
      img.alt = photo.alt;
      cap.textContent = btnShot.dataset.caption || photo.alt;
    }

    shots.forEach((btnShot, i) => {
      btnShot.addEventListener("click", () => {
        show(i);
        if (typeof box.showModal === "function") box.showModal();
      });
    });

    closeBtn?.addEventListener("click", () => box.close());
    box.addEventListener("click", (e) => {
      if (e.target === box) box.close();
    });
    $(".lightbox-nav.prev", box)?.addEventListener("click", () => show(index - 1));
    $(".lightbox-nav.next", box)?.addEventListener("click", () => show(index + 1));
    box.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
  }

  /* Sample booking widget */
  const widget = $("#book-widget");
  if (!widget) return;

  const SERVICES = [
    { id: "cut", name: "Classic cut", mins: 45, price: "$32", blurb: "Consultation, cut, and a clean finish." },
    { id: "fade", name: "Skin fade", mins: 50, price: "$40", blurb: "A detailed fade with scissor work on top." },
    { id: "scissor", name: "Scissor cut", mins: 50, price: "$38", blurb: "Shaped with shears, for longer or textured hair." },
    { id: "beard", name: "Beard trim & shape", mins: 25, price: "$22", blurb: "Outline, shape, and a tidy finish." },
    { id: "shave", name: "Hot towel shave", mins: 40, price: "$35", blurb: "A traditional straight-razor shave with hot towels." },
    { id: "cut-beard", name: "Cut + beard", mins: 60, price: "$48", blurb: "A classic cut with a full beard shape." },
    { id: "fade-beard", name: "Skin fade + beard", mins: 65, price: "$55", blurb: "A fade paired with a full beard shape." },
    { id: "kids", name: "Kids’ cut", mins: 30, price: "$24", blurb: "A patient cut for guests 12 and under." }
  ];

  const BARBERS = [
    { id: "any", initials: "—", name: "Any chair", meta: "First available", tone: "bone" },
    { id: "jm", initials: "J.M.", name: "J.M.", meta: "Fades & line work", tone: "ink" },
    { id: "ar", initials: "A.R.", name: "A.R.", meta: "Scissor cuts", tone: "crimson" },
    { id: "sk", initials: "S.K.", name: "S.K.", meta: "Beards & shaves", tone: "slate" },
    { id: "tv", initials: "T.V.", name: "T.V.", meta: "Crops & texture", tone: "bone" }
  ];

  const DAYS = [
    { id: "tue", label: "Tue 3", name: "Tuesday 3" },
    { id: "wed", label: "Wed 4", name: "Wednesday 4" },
    { id: "thu", label: "Thu 5", name: "Thursday 5" },
    { id: "fri", label: "Fri 6", name: "Friday 6" },
    { id: "sat", label: "Sat 7", name: "Saturday 7" }
  ];

  const SLOTS = ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30", "1:00", "1:30", "2:00", "2:30", "3:00", "3:30", "4:00", "5:00", "6:00"];
  const TAKEN = {
    tue: ["10:00", "1:00", "3:30"],
    wed: ["9:30", "11:00", "2:00", "5:00"],
    thu: ["11:30", "1:30", "6:00"],
    fri: ["9:00", "10:30", "2:30", "4:00"],
    sat: ["9:00", "9:30", "10:00", "11:00", "1:00"]
  };

  const state = { step: 1, service: null, barber: null, day: "tue", time: null };

  const serviceList = $("#service-list");
  const barberPicks = $("#barber-picks");
  const dayRow = $("#day-row");
  const slotGrid = $("#slot-grid");
  const summary = $("#booking-summary");
  const panels = [1, 2, 3, 4].map((n) => $(`#step-${n}`));
  const stepBtns = $$(".steps button", widget);

  function svcById(id) { return SERVICES.find((s) => s.id === id); }
  function barberById(id) { return BARBERS.find((b) => b.id === id); }
  function dayById(id) { return DAYS.find((d) => d.id === id); }

  serviceList.innerHTML = SERVICES.map((s) => `
    <li>
      <label class="choice">
        <input type="radio" name="service" value="${s.id}" ${state.service === s.id ? "checked" : ""}>
        <span class="name">${s.name}</span>
        <span class="price">${s.price}</span>
        <p class="meta">${s.mins} min · ${s.blurb}</p>
      </label>
    </li>`).join("");

  barberPicks.innerHTML = BARBERS.map((b) => `
    <label class="barber-pick">
      <input type="radio" name="barber" value="${b.id}" ${state.barber === b.id ? "checked" : ""}>
      <span class="mono tone-${b.tone}" aria-hidden="true"><span>${b.initials}</span></span>
      <p class="name">${b.name}</p>
      <p class="meta">${b.meta}</p>
    </label>`).join("");

  dayRow.innerHTML = DAYS.map((d) =>
    `<button type="button" data-day="${d.id}" aria-pressed="${d.id === state.day ? "true" : "false"}">${d.label}</button>`
  ).join("");

  function renderSlots() {
    const taken = TAKEN[state.day] || [];
    const hideLate = state.day === "sat";
    slotGrid.innerHTML = SLOTS.filter((t) => !(hideLate && (t === "5:00" || t === "6:00"))).map((t) => {
      const disabled = taken.includes(t);
      const pressed = state.time === t && !disabled;
      return `<button type="button" data-time="${t}" ${disabled ? "disabled" : ""} aria-pressed="${pressed ? "true" : "false"}">${t}</button>`;
    }).join("");
  }
  renderSlots();

  function renderSummary() {
    const s = state.service ? svcById(state.service) : null;
    const b = state.barber ? barberById(state.barber) : null;
    const d = state.day ? dayById(state.day) : null;
    summary.innerHTML = `
      <dl>
        <dt>Service</dt><dd>${s ? `${s.name} · ${s.price}` : "Not selected yet"}</dd>
        <dt>Chair</dt><dd>${b ? b.name : "Not selected yet"}</dd>
        <dt>Time</dt><dd>${state.time && d ? `${d.name}, ${state.time}` : "Not selected yet"}</dd>
      </dl>
      <p class="fine" style="margin-top:1rem">Sample prices and a sample week of times, for this demo only. Nothing is reserved.</p>`;
  }
  renderSummary();

  function go(step, opts) {
    state.step = step;
    panels.forEach((p, i) => p.classList.toggle("active", i === step - 1));
    stepBtns.forEach((b, i) => {
      const n = i + 1;
      if (n === step) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
      b.classList.toggle("is-done", n < step);
      b.disabled = n > step && !(n === 2 && state.service) && !(n === 3 && state.service && state.barber) && !(n === 4 && state.service && state.barber && state.time);
    });
    if (opts && opts.focus) {
      const heading = panels[step - 1]?.querySelector("h3");
      heading?.focus();
    }
    renderSummary();
  }

  serviceList.addEventListener("change", (e) => {
    if (e.target.name === "service") {
      state.service = e.target.value;
      renderSummary();
    }
  });
  barberPicks.addEventListener("change", (e) => {
    if (e.target.name === "barber") {
      state.barber = e.target.value;
      renderSummary();
    }
  });
  dayRow.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-day]");
    if (!b) return;
    state.day = b.dataset.day;
    state.time = null;
    $$("button", dayRow).forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
    renderSlots();
    renderSummary();
  });
  slotGrid.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-time]");
    if (!b || b.disabled) return;
    state.time = b.dataset.time;
    $$("button", slotGrid).forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
    renderSummary();
  });

  widget.addEventListener("click", (e) => {
    const next = e.target.closest("[data-next]");
    const back = e.target.closest("[data-back]");
    if (next) {
      if (state.step === 1 && !state.service) return flash("Choose a service to continue.");
      if (state.step === 2 && !state.barber) return flash("Choose a chair to continue.");
      if (state.step === 3 && !state.time) return flash("Choose a sample time to continue.");
      go(Math.min(4, state.step + 1), { focus: true });
    }
    if (back) go(Math.max(1, state.step - 1), { focus: true });
  });

  stepBtns.forEach((b, i) => {
    b.addEventListener("click", () => {
      const n = i + 1;
      if (n === 1) go(1, { focus: true });
      if (n === 2 && state.service) go(2, { focus: true });
      if (n === 3 && state.service && state.barber) go(3, { focus: true });
      if (n === 4 && state.service && state.barber && state.time) go(4, { focus: true });
    });
  });

  const detailsForm = $("#booking-form");
  const confirmBox = $("#booking-confirm");
  detailsForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!detailsForm.reportValidity()) return;
    if (!state.service || !state.barber || !state.time) return;
    const s = svcById(state.service);
    const b = barberById(state.barber);
    const d = dayById(state.day);
    confirmBox.innerHTML = `
      <div class="confirm-box">
        <span class="sample-flag">Sample confirmation</span>
        <h3>This booking was not placed.</h3>
        <p>You selected ${s.name} with ${b.name} on ${d.name} at ${state.time}. This widget is a placeholder. It does not connect to a live calendar, and nothing was reserved or charged.</p>
        <p class="fine">On a real site, this step would go to a tool such as Booksy or Squire — this demo is not affiliated with either.</p>
        <button class="btn primary" type="button" id="booking-reset">Start over</button>
      </div>`;
    confirmBox.classList.add("show");
    confirmBox.hidden = false;
    detailsForm.hidden = true;
    confirmBox.focus();
    $("#booking-reset")?.addEventListener("click", () => {
      confirmBox.hidden = true;
      confirmBox.classList.remove("show");
      confirmBox.innerHTML = "";
      detailsForm.hidden = false;
      detailsForm.reset();
      state.service = null;
      state.barber = null;
      state.day = "tue";
      state.time = null;
      $$("input", serviceList).forEach((i) => { i.checked = false; });
      $$("input", barberPicks).forEach((i) => { i.checked = false; });
      $$("button", dayRow).forEach((x) => x.setAttribute("aria-pressed", x.dataset.day === "tue" ? "true" : "false"));
      renderSlots();
      go(1, { focus: true });
    });
  });

  function flash(text) {
    let n = $("#widget-note");
    if (!n) {
      n = document.createElement("p");
      n.id = "widget-note";
      n.className = "fine";
      n.setAttribute("role", "status");
      $(".widget-body").prepend(n);
    }
    n.textContent = text;
  }

  go(1);
})();
