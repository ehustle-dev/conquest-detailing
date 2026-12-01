import { liveServices } from "./services.js";

const TEL = "tel:+61468583151";
const PHONE = "0468 583 151";
const EMAIL = "samconquest259@gmail.com";

const HANDSET = `<svg class="handset" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M8 3.6h2.1c.4 0 .7.2.9.6l.9 2.5a1 1 0 0 1-.4 1.2L10 9.2a12.5 12.5 0 0 0 4.8 4.8l1.3-1.5a1 1 0 0 1 1.2-.4l2.5.9c.4.2.6.5.6.9v2.1a1.8 1.8 0 0 1-1.8 1.8A15 15 0 0 1 4.2 5.4a1.8 1.8 0 0 1 1.8-1.8Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`;

const ARROW = `<svg class="arrow" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const RING = "M63.83 81.06A34 34 0 1 1 79.44 67.00";
const TAIL = "M56 68L92 88";

const PHOTOS = {
  "cq-wipe-door": {
    alt: "Gloved hand drying the door of a white SUV with a green microfibre cloth on a driveway.",
    w: 1200,
    h: 1200,
  },
  "cq-full-car": {
    alt: "Clean SUV on a driveway in morning light, with a front door open showing a tidy interior.",
    w: 1200,
    h: 1200,
  },
  "cq-interior-vacuum": {
    alt: "Vacuum nozzle running along the back seat of a family car, light coming through the side window.",
    w: 1200,
    h: 1200,
  },
  "cq-wheel": {
    alt: "Brush cleaning an alloy wheel on an SUV.",
    w: 1200,
    h: 1200,
  },
  "cq-kit": {
    alt: "Buckets, brushes and folded cloths on a concrete driveway beside a car tyre.",
    w: 1200,
    h: 1200,
  },
};

function swap(html, token, value) {
  return html.split(token).join(value);
}

function phoneAnchor(className = "phone") {
  return `<a class="${className}" href="${TEL}" aria-label="Call Conquest Detailing on ${PHONE}">${PHONE}</a>`;
}

function logoPicture(stem, w, h, kind) {
  const src = stem.includes("mark") ? `${stem}-transparent-${h === 36 ? "72" : "144"}` : `${stem}-h${h === 44 ? "88" : "176"}`;
  const src2 = stem.includes("mark") ? `${stem}-transparent-144` : `${stem}-h176`;
  const x2 = h === 36 ? "2x" : "2x";
  const x4 = "4x";
  return `<picture class="for-${kind}">
    <source type="image/webp" srcset="./images/logo/${src}.webp ${x2}, ./images/logo/${src2}.webp ${x4}">
    <img src="./images/logo/${src}.png" srcset="./images/logo/${src}.png ${x2}, ./images/logo/${src2}.png ${x4}" width="${w}" height="${h}" alt="">
  </picture>`;
}

function navLink(href, label, current) {
  return `<a href="${href}"${current ? ' aria-current="page"' : ""}>${label}</a>`;
}

function header(page) {
  const live = liveServices();
  const onService = live.some((service) => service.slug === page);
  const servicesCurrent = page === "services";
  const sub = live
    .map((service) => navLink(`./${service.slug}.html`, service.name, page === service.slug))
    .join("");
  return `<a class="skip" href="#content">Skip to the content</a>
<header class="site-header">
  <div class="header-inner">
    <a class="logo" href="./" aria-label="Conquest Detailing, home">
      <span class="brand-full">
        ${logoPicture("conquest-logo-transparent", 171, 44, "light")}
        ${logoPicture("conquest-logo-reversed-transparent", 171, 44, "rev")}
      </span>
      <span class="brand-mini">
        ${logoPicture("conquest-mark", 36, 36, "light")}
        ${logoPicture("conquest-mark-reversed", 36, 36, "rev")}
      </span>
    </a>
    <nav class="nav" aria-label="Pages">
      <div class="drop">
        <a href="./services.html"${servicesCurrent ? ' aria-current="page"' : ""}${onService ? ' class="is-section"' : ""}>Services</a>
        <div class="drop-panel">
          ${sub}
          <a href="./services.html">All services</a>
        </div>
      </div>
      ${navLink("./service-areas.html", "Service areas", page === "service-areas")}
      ${navLink("./about.html", "About", page === "about")}
      ${navLink("./faq.html", "FAQ", page === "faq")}
    </nav>
    <div class="header-tools">
      <a class="header-phone" href="${TEL}" aria-label="Call Conquest Detailing on ${PHONE}">${HANDSET}<span>${PHONE}</span></a>
      <a class="btn btn-quote header-quote" href="./quote.html"${page === "quote" ? ' aria-current="page"' : ""}>Get a quote</a>
      <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>
<nav class="mobile-menu" id="menu" aria-label="Menu" hidden>
  <a class="menu-logo" href="./" aria-label="Conquest Detailing, home"><img src="./images/logo/conquest-logo-reversed.svg" alt="" width="171" height="44"></a>
  ${navLink("./", "Home", page === "home")}
  ${navLink("./services.html", "Services", servicesCurrent)}
  ${live.map((service) => navLink(`./${service.slug}.html`, service.name, page === service.slug)).join("")}
  ${navLink("./service-areas.html", "Service areas", page === "service-areas")}
  ${navLink("./about.html", "About", page === "about")}
  ${navLink("./faq.html", "FAQ", page === "faq")}
  <a class="btn btn-quote" href="./quote.html"${page === "quote" ? ' aria-current="page"' : ""}>Get a quote</a>
  <a class="menu-phone" href="${TEL}" aria-label="Call Conquest Detailing on ${PHONE}">${PHONE}</a>
</nav>`;
}

function footer() {
  const live = liveServices();
  const serviceLinks = live.map((service) => `<li><a href="./${service.slug}.html">${service.name}</a></li>`).join("");
  return `<footer class="site-footer on-deep">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <a href="./"><img src="./images/logo/conquest-logo-reversed-transparent-h88.png" srcset="./images/logo/conquest-logo-reversed-transparent-h88.webp 2x, ./images/logo/conquest-logo-reversed-transparent-h176.webp 4x" width="171" height="44" alt="Conquest Detailing"></a>
      <p>Family owned and locally owned. Free quotes, price agreed first.</p>
    </div>
    <div class="footer-links">
      <ul>
        <li><a href="./">Home</a></li>
        <li><a href="./services.html">Services</a></li>
        ${serviceLinks}
      </ul>
      <ul>
        <li><a href="./service-areas.html">Service areas</a></li>
        <li><a href="./about.html">About</a></li>
        <li><a href="./faq.html">FAQ</a></li>
        <li><a href="./quote.html">Get a quote</a></li>
      </ul>
      <ul>
        <li><a href="./privacy.html">Privacy</a></li>
        <li><a href="./terms.html">Terms</a></li>
      </ul>
    </div>
    <div class="footer-contact">
      <p>${phoneAnchor()}</p>
      <p><a href="mailto:${EMAIL}">${EMAIL}</a></p>
      <p>Brisbane, Ipswich and the Gold Coast</p>
      <p>Monday to Saturday</p>
    </div>
  </div>
  <div class="wrap footer-fine">
    <p>© 2026 Conquest Detailing</p>
    <p>Photos are illustrative.</p>
  </div>
</footer>`;
}

function mobileBar() {
  return `<div class="mobile-bar">
  <a class="btn btn-call" href="${TEL}" aria-label="Call Conquest Detailing on ${PHONE}">${HANDSET}Call</a>
  <a class="btn btn-quote" href="./quote.html">Get a quote</a>
</div>`;
}

function field(id, label, control, help = "", extra = "") {
  return `<div class="field ${extra}">
    <label for="${id}">${label}</label>
    ${control}
    ${help ? `<p class="help" id="${id}-help">${help}</p>` : ""}
    <p class="field-error" id="${id}-error" hidden></p>
  </div>`;
}

function renderForm(kind, preselect, page) {
  const live = liveServices();
  const options = [
    `<option value=""${preselect ? "" : " selected"}>Choose one</option>`,
    ...live.map(
      (service) =>
        `<option value="${service.formValue}"${service.formValue === preselect ? " selected" : ""}>${service.formValue}</option>`,
    ),
    `<option value="Not sure"${preselect === "Not sure" ? " selected" : ""}>Not sure</option>`,
  ].join("");

  const service = field(
    "q-service",
    "What do you need?",
    `<select id="q-service" name="service" required>${options}</select>`,
    "",
    "field-service",
  );
  const notSure = `<p class="help not-sure" data-not-sure hidden>Tell us about the car below and we'll suggest one.</p>`;
  const vehicle = field(
    "q-vehicle",
    "Vehicle",
    `<input id="q-vehicle" name="vehicle" type="text" required autocomplete="off" placeholder="Make and model, e.g. Toyota RAV4" aria-describedby="q-vehicle-help">`,
    "Year and colour help too, if you know them.",
    "field-vehicle",
  );
  const size = field(
    "q-size",
    "Size",
    `<select id="q-size" name="size">
      <option value="" selected>Choose one</option>
      <option>Small car (hatch or small sedan)</option>
      <option>Medium car or SUV</option>
      <option>Large SUV, ute or 4WD</option>
      <option>Not sure</option>
    </select>`,
    "",
    "field-size",
  );
  const suburb = field(
    "q-suburb",
    "Suburb",
    `<input id="q-suburb" name="suburb" type="text" required autocomplete="address-level2" placeholder="e.g. Springfield Lakes" aria-describedby="q-suburb-help">`,
    "So we can check it's in our area.",
    "field-suburb",
  );
  const name = field(
    "q-name",
    "Your name",
    `<input id="q-name" name="name" type="text" required autocomplete="name">`,
    "",
    "field-name",
  );
  const phone = field(
    "q-phone",
    "Phone",
    `<input id="q-phone" name="phone" type="tel" required autocomplete="tel" inputmode="tel" placeholder="04xx xxx xxx">`,
    "",
    "field-phone",
  );
  const email = field(
    "q-email",
    "Email (optional)",
    `<input id="q-email" name="email" type="email" autocomplete="email">`,
    "",
    "field-email",
  );
  const photos = field(
    "q-photos",
    "Photos (optional)",
    `<input id="q-photos" name="photos" type="file" accept="image/*" multiple aria-describedby="q-photos-help">`,
    "A few photos help us price it properly. Inside and out, if you can.",
    "field-photos",
  );
  const day = field(
    "q-day",
    "Preferred day",
    `<select id="q-day" name="day">
      <option selected>Any day, Monday to Saturday</option>
      <option>Monday</option>
      <option>Tuesday</option>
      <option>Wednesday</option>
      <option>Thursday</option>
      <option>Friday</option>
      <option>Saturday</option>
    </select>`,
    "",
    "field-day",
  );
  const rows = kind === "full" ? 6 : 3;
  const message = field(
    "q-message",
    "Anything else?",
    `<textarea id="q-message" name="message" rows="${rows}" placeholder="Dog hair in the back, sand from a beach trip, a spill you'd rather not talk about."></textarea>`,
    "",
    "field-message",
  );

  const place = `<div class="pair pair-place">${vehicle}${suburb}</div>`;
  const who = `<div class="pair">${name}${phone}</div>`;
  const more = `${size}${email}${photos}${day}${message}`;
  const tail = `<button class="details-toggle" type="button" aria-expanded="false" aria-controls="more-details">More details (photos, size, day)</button><div class="form-more" id="more-details">${more}</div>`;
  const fields =
    kind === "full"
      ? `${service}${notSure}${place}${size}${who}${email}${photos}${day}${message}`
      : kind === "suburb"
        ? `${place}${service}${notSure}${who}${tail}`
        : `${service}${notSure}${place}${who}${tail}`;

  return `<!-- Max: wire sending later. action="#" on purpose. -->
<form class="qform${kind === "full" ? " is-full" : ""}${kind === "suburb" ? " is-suburb" : ""}" id="quote-form" name="contact" action="#" method="post" enctype="multipart/form-data">
  <div class="qform-success" hidden>
    <svg class="qform-q" viewBox="0 0 100 100" width="64" height="64" aria-hidden="true" focusable="false"><path class="cq-ring" d="${RING}" fill="none" stroke="#0E3A2F" stroke-width="14" stroke-linecap="round"/><path class="cq-tail" d="${TAIL}" fill="none" stroke="#2FC28B" stroke-width="14" stroke-linecap="round"/></svg>
    <h2>Quote request sent.</h2>
    <p>Thanks. We'll be in touch with a price. If it's easier to talk, call ${phoneAnchor()}.</p>
  </div>
  <div class="qform-fail" hidden>
    <h2>That didn't send.</h2>
    <p>Sorry about that. Please call ${phoneAnchor()}, or email the details to ${EMAIL}.</p>
  </div>
  <fieldset class="qform-fields">
    <legend><span class="qform-title">Get your quote</span></legend>
    <p class="sr-only" aria-live="polite" data-ring-status></p>
    <p class="hp"><label>Leave this empty. <input name="bot-field" type="text" tabindex="-1" autocomplete="off"></label></p>
    <input type="hidden" name="page" value="${page}">
    ${fields}
    <div class="qform-actions">
      <button class="btn btn-quote" type="submit">Send for a quote</button>
      <p class="qform-call">Or call ${phoneAnchor()}</p>
      <p class="qform-help">Free quote. The price is agreed before we start.</p>
    </div>
  </fieldset>
</form>`;
}

function lensPicture(id, size, eager) {
  const photo = PHOTOS[id];
  const sizes = `(max-width: 899px) 200px, ${size}px`;
  const lazy = eager ? ' fetchpriority="high"' : ' loading="lazy"';
  return `<picture>
    <source type="image/webp" srcset="./images/photos/${id}-800w.webp 800w, ./images/photos/${id}.webp 1200w" sizes="${sizes}">
    <img src="./images/photos/${id}.jpg" srcset="./images/photos/${id}-800w.jpg 800w, ./images/photos/${id}.jpg 1200w" sizes="${sizes}" width="${photo.w}" height="${photo.h}" alt="${photo.alt}"${lazy} decoding="async">
  </picture>`;
}

function lensHTML(id, size, flags) {
  const onDeep = flags.includes("on-deep");
  const tail = flags.includes("tail");
  const eager = flags.includes("eager");
  const stroke = onDeep ? "#F5F8F5" : "#0E3A2F";
  const tailPath = tail
    ? `<path class="cq-tail" d="${TAIL}" fill="none" stroke="#2FC28B" stroke-width="14" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`
    : "";
  return `<div class="lens lens-${size}${tail ? " has-tail" : ""}">
    ${lensPicture(id, size, eager)}
    <svg class="lens-svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path class="cq-ring" d="${RING}" fill="none" stroke="${stroke}" stroke-width="14" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
      ${tailPath}
    </svg>
  </div>`;
}

function homeLenses() {
  const items = liveServices()
    .map(
      (service) => `<li>
      <a href="./${service.slug}.html">
        ${lensHTML(service.lens, 280, "")}
        <span class="lens-name">${service.homeName}</span>
        <span class="lens-text">${service.blurb}</span>
      </a>
    </li>`,
    )
    .join("");
  if (!items) return "";
  return `<ul class="lens-row">${items}</ul>`;
}

function serviceTable() {
  const live = liveServices();
  if (!live.length) return "";
  const heads = live.map((service) => `<th scope="col">${service.name}</th>`).join("");
  const row = (label, pick) =>
    `<tr><th scope="row">${label}</th>${live.map((service) => `<td>${pick(service)}</td>`).join("")}</tr>`;
  const table = `<table class="menu-table">
    <caption class="sr-only">What each detail is for</caption>
    <thead><tr><th scope="col"><span class="sr-only">Detail</span></th>${heads}</tr></thead>
    <tbody>
      ${row("What it covers", (service) => service.covers)}
      ${row("Good for", (service) => service.goodFor)}
      ${row("Price", () => "Fixed price, quoted free")}
      ${row("Page", (service) => `<a class="text-link" href="./${service.slug}.html">${service.name} ${ARROW}</a>`)}
    </tbody>
  </table>`;
  const stack = live
    .map(
      (service) => `<article class="menu-block">
      <h3>${service.name}</h3>
      <p class="row-label">What it covers</p>
      <p>${service.covers}</p>
      <p class="row-label">Good for</p>
      <p>${service.goodFor}</p>
      <p class="row-label">Price</p>
      <p>Fixed price, quoted free</p>
      <p><a class="text-link" href="./${service.slug}.html">${service.name} ${ARROW}</a></p>
    </article>`,
    )
    .join("");
  return `${table}<div class="menu-stack">${stack}</div>`;
}

function processSteps() {
  const steps = [
    ["Photos and a few details", `Fill in the form or call ${phoneAnchor()}. A few photos of the car help us price it properly.`],
    ["The price, agreed", "You get a free, fixed quote for the job you described. Nothing starts until you're happy with it."],
    ["The detail", "We do the job we quoted, on a day that suits you, Monday to Saturday."],
    ["The walk-around", "When it's done, you look the car over with us before we pack up."],
  ];
  const items = steps
    .map(([title, copy], index) => {
      const last = index === steps.length - 1;
      const mark = last
        ? `<svg class="step-ring step-q" viewBox="0 0 100 100" width="36" height="36" aria-hidden="true" focusable="false"><path class="cq-ring" d="${RING}" fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round"/><path class="cq-tail" d="${TAIL}" fill="none" stroke="#2FC28B" stroke-width="14" stroke-linecap="round"/></svg>`
        : `<svg class="step-ring" viewBox="16 16 68 68" width="18" height="18" aria-hidden="true" focusable="false"><path d="${RING}" fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round"/></svg>`;
      return `<li${last ? ' class="run-last"' : ""}>
        <span class="run-mark">${mark}</span>
        <h3>${title}</h3>
        <p>${copy}</p>
      </li>`;
    })
    .join("");
  return `<div class="run">
    <svg class="run-line run-line-x" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="run-stroke" d="M1 4 H99" pathLength="100" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>
    <svg class="run-line run-line-y" viewBox="0 0 8 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="run-stroke" d="M4 1 V99" pathLength="100" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>
    <ol>${items}</ol>
  </div>`;
}

function quoteClose(heading) {
  return `<section class="close on-deep">
  <div class="wrap close-grid">
    <div class="close-copy">
      <h2>${heading}</h2>
      ${phoneAnchor("close-phone phone")}
      <p>Free quotes, fixed price, Monday to Saturday.</p>
      <div class="close-actions">
        <a class="btn btn-quote" href="./quote.html">Get a quote</a>
        <a class="btn btn-call" href="${TEL}" aria-label="Call Conquest Detailing on ${PHONE}">${HANDSET}Call</a>
      </div>
    </div>
    <div class="close-mark" aria-hidden="true">
      <svg viewBox="0 0 100 100" width="420" height="420" focusable="false"><path d="${RING}" fill="none" stroke="#B4C3BE" stroke-width="14" stroke-linecap="round"/><path d="${TAIL}" fill="none" stroke="#2FC28B" stroke-width="14" stroke-linecap="round"/></svg>
    </div>
  </div>
</section>`;
}

function heroPhoto(id) {
  if (id === "cq-driveway-wide") {
    return `<div class="hero-media"><picture>
      <source type="image/webp" srcset="./images/photos/cq-driveway-wide-800w.webp 800w, ./images/photos/cq-driveway-wide-1200w.webp 1200w, ./images/photos/cq-driveway-wide-1600w.webp 1600w, ./images/photos/cq-driveway-wide.webp 1914w" sizes="100vw">
      <img src="./images/photos/cq-driveway-wide.jpg" srcset="./images/photos/cq-driveway-wide-800w.jpg 800w, ./images/photos/cq-driveway-wide-1200w.jpg 1200w, ./images/photos/cq-driveway-wide-1600w.jpg 1600w, ./images/photos/cq-driveway-wide.jpg 1914w" sizes="100vw" width="1914" height="820" alt="Family SUV parked on a suburban driveway in front of a brick house and a gum tree, morning light." fetchpriority="high" decoding="async">
    </picture></div>`;
  }
  const photo = PHOTOS[id];
  return `<div class="hero-media"><picture>
    <source type="image/webp" srcset="./images/photos/${id}-800w.webp 800w, ./images/photos/${id}.webp 1200w" sizes="100vw">
    <img src="./images/photos/${id}.jpg" srcset="./images/photos/${id}-800w.jpg 800w, ./images/photos/${id}.jpg 1200w" sizes="100vw" width="${photo.w}" height="${photo.h}" alt="${photo.alt}" fetchpriority="high" decoding="async">
  </picture></div>`;
}

function widePhoto() {
  return `<picture>
    <source type="image/webp" srcset="./images/photos/cq-driveway-wide-800w.webp 800w, ./images/photos/cq-driveway-wide-1200w.webp 1200w, ./images/photos/cq-driveway-wide-1600w.webp 1600w, ./images/photos/cq-driveway-wide.webp 1914w" sizes="100vw">
    <img src="./images/photos/cq-driveway-wide.jpg" srcset="./images/photos/cq-driveway-wide-800w.jpg 800w, ./images/photos/cq-driveway-wide-1200w.jpg 1200w, ./images/photos/cq-driveway-wide-1600w.jpg 1600w, ./images/photos/cq-driveway-wide.jpg 1914w" sizes="100vw" width="1914" height="820" alt="Family SUV parked on a suburban driveway in front of a brick house and a gum tree, morning light." loading="lazy" decoding="async">
  </picture>`;
}

function portraitPhoto() {
  return `<picture>
    <source type="image/webp" srcset="./images/photos/cq-interior-vacuum-4x5-640w.webp 640w, ./images/photos/cq-interior-vacuum-4x5-896w.webp 896w, ./images/photos/cq-interior-vacuum-4x5.webp 1122w" sizes="(max-width: 800px) 100vw, 420px">
    <img src="./images/photos/cq-interior-vacuum-4x5.jpg" srcset="./images/photos/cq-interior-vacuum-4x5-640w.jpg 640w, ./images/photos/cq-interior-vacuum-4x5-896w.jpg 896w, ./images/photos/cq-interior-vacuum-4x5.jpg 1122w" sizes="(max-width: 800px) 100vw, 420px" width="1122" height="1402" alt="Vacuum nozzle running along the back seat of a family car, light coming through the side window." loading="lazy" decoding="async">
  </picture>`;
}

function headAssets() {
  return `<link rel="icon" href="./favicon.ico" sizes="any">
<link rel="icon" type="image/svg+xml" href="./favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="./favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="./favicon-16.png">
<link rel="apple-touch-icon" href="./apple-touch-icon.png">
<link rel="manifest" href="./site.webmanifest">
<meta name="theme-color" content="#0E3A2F">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:SOFT,WONK,opsz,wght@50,0,9..144,400;50,0,9..144,800&display=swap" rel="stylesheet">
<script>document.documentElement.classList.remove("no-js");document.documentElement.classList.add("js");</script>`;
}

export function applySite(html) {
  const page = html.match(/data-page="([^"]+)"/)?.[1] || "";
  const formKind = html.match(/data-form="([^"]+)"/)?.[1] || "none";
  const preselect = html.match(/data-preselect="([^"]*)"/)?.[1] || "";
  let out = html;
  out = swap(out, "<!--HEAD_ASSETS-->", headAssets());
  out = swap(out, "<!--SITE_HEADER-->", header(page));
  out = swap(out, "<!--SITE_FOOTER-->", footer());
  out = swap(out, "<!--MOBILE_BAR-->", mobileBar());
  out = swap(out, "<!--QUOTE_FORM-->", formKind === "none" ? "" : renderForm(formKind, preselect, page));
  out = swap(out, "<!--HOME_LENSES-->", homeLenses());
  out = swap(out, "<!--SERVICE_TABLE-->", serviceTable());
  out = swap(out, "<!--PROCESS-->", processSteps());
  out = swap(out, "<!--WIDE-->", widePhoto());
  out = out.replace(/<!--HERO:([a-z0-9-]+)-->/g, (_, id) => heroPhoto(id));
  out = swap(out, "<!--PORTRAIT-->", portraitPhoto());
  out = out.replace(/<!--LENS:([a-z0-9-]+):(\d+)((?::[a-z0-9-]+)*)-->/g, (_, id, size, flagText) =>
    lensHTML(id, Number(size), (flagText || "").split(":").filter(Boolean)),
  );
  out = out.replace(/<!--QUOTE_CLOSE:([\s\S]*?)-->/g, (_, heading) => quoteClose(heading.trim()));
  return out;
}
