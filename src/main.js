const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setupHeader() {
  const onScroll = () => {
    document.body.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function setupMenu() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".mobile-menu");
  if (!toggle || !menu) return;
  const close = () => {
    document.body.classList.remove("menu-open");
    menu.classList.remove("is-open");
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  };
  const open = () => {
    document.body.classList.add("menu-open");
    menu.classList.add("is-open");
    menu.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
  };
  toggle.addEventListener("click", () => {
    if (document.body.classList.contains("menu-open")) close();
    else open();
  });
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

function setupBar() {
  const bar = document.querySelector(".mobile-bar");
  const hero = document.querySelector(".hero, .plain-hero, .miss");
  if (!bar || !hero) return;
  const onScroll = () => {
    const past = hero.getBoundingClientRect().bottom < 72;
    bar.classList.toggle("is-on", past);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function validPhone(value) {
  const digits = value.replace(/[\s()-]/g, "");
  return /^04\d{8}$/.test(digits) || /^\+?614\d{8}$/.test(digits);
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function setError(input, message) {
  const wrap = input.closest(".field");
  const slot = wrap?.querySelector(".field-error");
  if (!slot) return;
  if (message) {
    input.setAttribute("aria-invalid", "true");
    if (input.id) input.setAttribute("aria-describedby", `${input.id}-error`);
    slot.hidden = false;
    slot.textContent = message;
    return;
  }
  input.removeAttribute("aria-invalid");
  slot.hidden = true;
  slot.textContent = "";
}

function filledCount(form) {
  const value = (name) => form.querySelector(`[name="${name}"]`)?.value.trim() || "";
  let count = 0;
  if (value("service")) count += 1;
  if (value("vehicle")) count += 1;
  if (value("suburb")) count += 1;
  if (value("name")) count += 1;
  if (validPhone(value("phone"))) count += 1;
  return count;
}

function paintRing(form) {
  const ring = form.querySelector(".qform-mark .cq-ring");
  const status = form.querySelector("[data-ring-status]");
  const count = filledCount(form);
  if (ring) {
    const length = ring.getTotalLength();
    ring.style.strokeDasharray = `${length}`;
    ring.style.strokeDashoffset = `${length * (1 - count / 5)}`;
  }
  if (status) {
    status.textContent = count === 5 ? "All set. Send when you're ready." : `${count} of 5 needed details done.`;
  }
  const hint = form.querySelector("[data-not-sure]");
  const service = form.querySelector('[name="service"]');
  if (hint && service) hint.hidden = service.value !== "Not sure";
}

function photoMessage(input) {
  const files = [...(input.files || [])];
  for (const file of files) {
    if (!file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) {
      return "That file didn't work. Try a photo under 10 MB, or leave it out and send the form.";
    }
  }
  return "";
}

function validate(form) {
  const service = form.querySelector('[name="service"]');
  const vehicle = form.querySelector('[name="vehicle"]');
  const suburb = form.querySelector('[name="suburb"]');
  const name = form.querySelector('[name="name"]');
  const phone = form.querySelector('[name="phone"]');
  const email = form.querySelector('[name="email"]');
  const photos = form.querySelector('[name="photos"]');
  let first = null;
  const check = (input, message) => {
    setError(input, message);
    if (message && !first) first = input;
  };
  check(service, service.value ? "" : 'Pick a service, or "Not sure".');
  check(vehicle, vehicle.value.trim() ? "" : "Tell us the make and model.");
  check(suburb, suburb.value.trim() ? "" : "Add your suburb so we can check the area.");
  check(name, name.value.trim() ? "" : "Add your name.");
  if (!phone.value.trim()) check(phone, "Add a phone number we can call you back on.");
  else check(phone, validPhone(phone.value) ? "" : "That number doesn't look right. Try 04xx xxx xxx.");
  if (email && email.value.trim()) check(email, validEmail(email.value) ? "" : "That email doesn't look right.");
  else if (email) setError(email, "");
  if (photos) check(photos, photoMessage(photos));
  if (first) {
    const more = first.closest(".form-more");
    if (more && !form.classList.contains("is-expanded")) {
      form.classList.add("is-expanded");
      const toggle = form.querySelector(".details-toggle");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "true");
        toggle.textContent = "Fewer details";
      }
    }
    first.focus();
    return false;
  }
  return true;
}

function setupForms() {
  document.querySelectorAll(".qform").forEach((form) => {
    form.setAttribute("novalidate", "");
    const toggle = form.querySelector(".details-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const open = form.classList.toggle("is-expanded");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.textContent = open ? "Fewer details" : "More details (photos, size, day)";
      });
    }
    const paint = () => paintRing(form);
    form.addEventListener("input", paint);
    form.addEventListener("change", paint);
    paint();
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      validate(form);
      /* Max wires sending. A valid form stays on the page until that handler exists. */
    });
  });
}

function setupProcess() {
  document.querySelectorAll(".run").forEach((run) => {
    const close = () => run.classList.add("is-closed");
    const draw = () => {
      run.classList.add("is-drawn");
      if (reduce) {
        close();
        return;
      }
      window.setTimeout(close, 820);
    };
    if (reduce || !("IntersectionObserver" in window)) {
      draw();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          draw();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(run);
  });
}

setupHeader();
setupMenu();
setupBar();
setupForms();
setupProcess();
