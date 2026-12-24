const bikes = [
  {
    brand: "Yamaha", model: "YZF-R15", licence: "2B", cc: "155 cc", type: "Sport",
    image: "r15.jpg", photo: "2019 Yamaha YZF-R15.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2019_Yamaha_YZF-R15.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A mini superbike with big-bike looks. Light and engaging, with a sportier lean than your Sniper.",
    best: "Weekend fun with everyday potential.", link: "https://sgbikemart.com.sg/listing/newbikes/listing/?license_class=2B"
  },
  {
    brand: "Yamaha", model: "MT-15", licence: "2B", cc: "155 cc", type: "Street",
    image: "mt15.jpg", photo: "2018 Yamaha MT-15.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2018_Yamaha_MT-15.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "The R15's more upright street-bike cousin. All the sharp looks, with an easier-going city stance.",
    best: "A playful step sideways from an underbone.", link: "https://sgbikemart.com.sg/listing/newbikes/listing/?license_class=2B"
  },
  {
    brand: "Yamaha", model: "NMAX 155", licence: "2B", cc: "155 cc", type: "Scooter",
    image: "nmax.jpg", photo: "2025 Yamaha NMAX 155 Standard.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2025_Yamaha_NMAX_155_Standard.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "Twist, go, repeat. Comfortable, practical and a good excuse to leave the backpack at home.",
    best: "Effortless daily commuting.", link: "https://yamahamotorsg.com/product/nmax-155-a-ecvt/"
  },
  {
    brand: "Honda", model: "ADV160", licence: "2B", cc: "157 cc", type: "Scooter",
    image: "adv160.png", photo: "2022 Honda ADV160.png", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2022_Honda_ADV160.png", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A practical automatic scooter dressed for adventure. The upright position and storage are handy in town.",
    best: "Commutes with a dash of adventure style.", link: "https://sgbikemart.com.sg/listing/newbikes/listing/dealer/?bike_type=4&license_class=2B"
  },
  {
    brand: "Honda", model: "Wave 125i", licence: "2B", cc: "125 cc", type: "Underbone",
    image: "wave.png", photo: "2021 Honda Wave 125i (Alloy).png", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2021_Honda_Wave_125i_(Alloy).png", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "Simple, light and refreshingly fuss-free. If you love the Sniper's underbone shape, this feels familiar.",
    best: "Keeping the daily ride simple.", link: "https://sgbikemart.com.sg/listing/newbikes/listing/?license_class=2B"
  },
  {
    brand: "KTM", model: "200 Duke", licence: "2B", cc: "199 cc", type: "Street",
    image: "duke.jpg", photo: "2020 Duke 200.jpg", author: "Subjekt666",
    source: "https://commons.wikimedia.org/wiki/File:2020_Duke_200.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A cheeky little street bike that likes to feel lively. A fun choice if your commute needs more character.",
    best: "Riders who like a bit of attitude.", link: "https://sgbikemart.com.sg/motorcycles/KTM/ktm-200-duke/"
  },
  {
    brand: "Yamaha", model: "Aerox 155", licence: "2B", cc: "155 cc", type: "Scooter",
    image: "aerox.jpg", photo: "2021 Yamaha Aerox 155 ABS.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2021_Yamaha_Aerox_155_ABS.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A sporty-looking automatic that makes city runs easy without looking too sensible.",
    best: "Scooter convenience with a sporty streak.", link: "https://motovaultsg.com/2026/12/05/best-used-class-2b-scooters-singapore/"
  },
  {
    brand: "Honda", model: "PCX160", licence: "2B", cc: "157 cc", type: "Scooter",
    image: "pcx.jpg", photo: "2021 Honda PCX 160 Standard.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2021_Honda_PCX_160_Standard.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "Comfortable, easy-going and made for the everyday. It's the kind of scooter that makes errands feel less like errands.",
    best: "Comfort and practical storage.", link: "https://sgbikemart.com.sg/listing/newbikes/listing/dealer/?page=4&license_class=2B"
  },
  {
    brand: "Yamaha", model: "XSR155", licence: "2B", cc: "155 cc", type: "Retro",
    image: "xsr.jpg", photo: "2019 Yamaha XSR155 Premium.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2019_Yamaha_XSR155_Premium.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "Retro looks meet a modern, light-footed ride. A cool alternative if you want to keep things familiar in size.",
    best: "Classic style on a 2B licence.", link: "https://sgbikemart.com.sg/listing/newbikes/listing/dealer/?page=4&license_class=2B"
  },
  {
    brand: "Honda", model: "CBR150R", licence: "2B", cc: "149 cc", type: "Sport",
    image: "cbr.jpg", photo: "2021 Honda CBR150R ABS.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2021_Honda_CBR150R_ABS.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A small sport bike with sharp looks and a manageable feel. Worth a look on the used market.",
    best: "Sport-bike style without a big jump in size.", link: "https://sgbikemart.com.sg/listing/usedbike/honda-honda-cbr150r/32373/"
  },
  {
    brand: "Yamaha", model: "YZF-R3", licence: "2A", cc: "321 cc", type: "Sport",
    image: "r3.jpg", photo: "2015 Yamaha YZF-R3 right.JPG", author: "Dennis Bratland",
    source: "https://commons.wikimedia.org/wiki/File:2015_Yamaha_YZF-R3_right.JPG", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A natural next chapter for Yamaha sport-bike fans. A smoother, bigger-feeling ride without going overboard.",
    best: "Your first proper sport-bike upgrade.", link: "https://sgbikemart.com.sg/listing/usedbike/model/yamaha-yzf-r3/"
  },
  {
    brand: "Kawasaki", model: "Ninja 400", licence: "2A", cc: "399 cc", type: "Sport",
    image: "ninja.jpg", photo: "Kawasaki Ninja 400 June 2022 001.jpg", author: "Kidfly182",
    source: "https://commons.wikimedia.org/wiki/File:Kawasaki_Ninja_400_June_2022_001.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "Sharp styling and plenty of get-up-and-go, with a reputation for being approachable. Look for used examples.",
    best: "Sporty looks with everyday versatility.", link: "https://sgbikemart.com.sg/listing/newbikes/model/motorcycle-for-sale/class/class-2a/?page=15"
  },
  {
    brand: "Royal Enfield", model: "Hunter 350", licence: "2A", cc: "349 cc", type: "Retro",
    image: "hunter.png", photo: "Hunter 350 side view India Model.png", author: "Pintu dasaundhi",
    source: "https://commons.wikimedia.org/wiki/File:Hunter_350_side_view_India_Model.png", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A laid-back, classic-looking roadster. Less about chasing speed, more about enjoying the ride there.",
    best: "Easygoing rides and old-school charm.", link: "https://sgbikemart.com.sg/motorcycles/royal%20enfield/royal-enfield-hunter-350/"
  },
  {
    brand: "Triumph", model: "Speed 400", licence: "2A", cc: "398 cc", type: "Retro",
    image: "speed.jpg", photo: "Triumph Speed 400.jpg", author: "Corvettec6r",
    source: "https://commons.wikimedia.org/wiki/File:Triumph_Speed_400.jpg", licenceUrl: "https://creativecommons.org/licenses/by/4.0/", licenceName: "CC BY 4.0",
    description: "Classic roadster style with a modern feel. A handsome all-rounder for city trips and weekend escapes.",
    best: "A little premium charm without the bulk.", link: "https://sgbikemart.com.sg/listing/newbikes/model/triumph-speed-400/"
  },
  {
    brand: "Honda", model: "CB400 Super Four", licence: "2A", cc: "399 cc", type: "Street",
    image: "cb400.jpg", photo: "Honda CB400 Super Four.jpg", author: "Sunblock at English Wikipedia",
    source: "https://commons.wikimedia.org/wiki/File:Honda_CB400_Super_Four.jpg", licenceUrl: "https://commons.wikimedia.org/wiki/File:Honda_CB400_Super_Four.jpg", licenceName: "Public domain",
    description: "A Singapore 2A favourite with a smooth, composed character. Older Super Fours are used bikes, so condition matters.",
    best: "A classic all-rounder with a loyal following.", link: "https://motovaultsg.com/2026/12/21/best-used-class-2a-bikes-singapore/"
  },
  {
    brand: "Yamaha", model: "MT-03", licence: "2A", cc: "321 cc", type: "Street",
    image: "mt03.jpg", photo: "Yamaha mt-03 in Dnipro.jpg", author: "Alex Blokha",
    source: "https://commons.wikimedia.org/wiki/File:Yamaha_mt-03_in_Dnipro.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "The R3's upright sibling: friendly, nimble and less tucked-in for everyday riding.",
    best: "A manageable first 2A street bike.", link: "https://motovaultsg.com/2026/12/21/best-used-class-2a-bikes-singapore/"
  },
  {
    brand: "Yamaha", model: "XMAX 300", licence: "2A", cc: "292 cc", type: "Scooter",
    image: "xmax.jpg", photo: "2022 Yamaha XMAX 300 Connected.jpg", author: "Chanokchon",
    source: "https://commons.wikimedia.org/wiki/File:2022_Yamaha_XMAX_300_Connected.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A bigger scooter for riders who want extra comfort, weather protection and room for their things.",
    best: "The practical upgrade for longer commutes.", link: "https://sgbikemart.com.sg/listing/usedbike/model/motorcycle-for-sale/class/class-2a/?page=13"
  },
  {
    brand: "KTM", model: "390 Duke (373 cc)", licence: "2A", cc: "373 cc", type: "Street",
    image: "duke390.jpg", photo: "2015 KTM 390 Duke left.JPG", author: "Dennis Bratland",
    source: "https://commons.wikimedia.org/wiki/File:2015_KTM_390_Duke_left.JPG", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "An energetic older-generation Duke with sharp street-bike personality. Check the exact year: newer 390s may exceed 400 cc.",
    best: "A lively used-bike upgrade.", link: "https://motovaultsg.com/2026/12/21/best-used-class-2a-bikes-singapore/"
  },
  {
    brand: "Kawasaki", model: "Z400", licence: "2A", cc: "399 cc", type: "Street",
    image: "z400.jpg", photo: "The frontview of Kawasaki Z400 mid-year 2019.jpg", author: "Tokumeigakarinoaoshima",
    source: "https://commons.wikimedia.org/wiki/File:The_frontview_of_Kawasaki_Z400_mid-year_2019.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "Ninja 400 spirit in a more upright, stripped-back package. A nice middle ground between sporty and sensible.",
    best: "A street bike for commuting and weekend rides.", link: "https://motovaultsg.com/2026/12/21/best-used-class-2a-bikes-singapore/"
  },
  {
    brand: "Royal Enfield", model: "Classic 350", licence: "2A", cc: "349 cc", type: "Retro",
    image: "classic.jpg", photo: "2022Classic350.jpg", author: "Billyinthedarbies",
    source: "https://commons.wikimedia.org/wiki/File:2022Classic350.jpg", licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/", licenceName: "CC BY-SA 4.0",
    description: "A relaxed roadster with old-school looks and a wonderfully unhurried vibe. Check the year, as older versions differ.",
    best: "Taking the scenic way home.", link: "https://sgbikemart.com.sg/listing/usedbike/model/royal-enfield-classic-350/"
  }
];

const list = document.querySelector("#bike-list");
const count = document.querySelector("#results-count");
const empty = document.querySelector("#empty-state");
const typeFilter = document.querySelector("#type-filter");
const brandFilter = document.querySelector("#brand-filter");
const classButtons = [...document.querySelectorAll("[data-class]")];
let selectedClass = "all";

function renderBikes() {
  const visible = bikes.filter(bike =>
    (selectedClass === "all" || bike.licence === selectedClass) &&
    (typeFilter.value === "all" || bike.type === typeFilter.value) &&
    (brandFilter.value === "all" || bike.brand === brandFilter.value)
  );
  list.innerHTML = visible.map(bike => `
    <article class="bike-row">
      <div class="bike-photo"><img src="assets/${bike.image}" alt="${bike.brand} ${bike.model} motorcycle" loading="lazy"></div>
      <div class="bike-info"><span class="bike-number">CLASS ${bike.licence} / ${bike.brand.toUpperCase()}</span><h3>${bike.model}</h3><span class="bike-spec">${bike.cc} &nbsp;·&nbsp; ${bike.brand}</span></div>
      <div class="bike-description"><p>${bike.description}</p><strong>Good for:</strong> ${bike.best}</div>
      <div class="bike-category"><span class="style-pill">${bike.type} ↗</span><a href="${bike.link}" target="_blank" rel="noopener noreferrer" aria-label="Explore ${bike.brand} ${bike.model} sources (opens in a new tab)">Explore ↗</a></div>
    </article>`).join("");
  count.textContent = `SHOWING ${visible.length} OF ${bikes.length} BIKES`;
  empty.hidden = visible.length !== 0;
}

function setClass(value) {
  selectedClass = value;
  classButtons.forEach(button => {
    const active = button.dataset.class === value;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderBikes();
}

const themeToggle = document.querySelector("#theme-toggle");
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.querySelector(".theme-text").textContent = dark ? "Light mode" : "Dark mode";
}
themeToggle.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("moto-theme", theme); } catch (_) {}
  updateThemeButton();
});
updateThemeButton();

const tickerToggle = document.querySelector("#ticker-toggle");
tickerToggle.addEventListener("click", () => {
  const paused = document.querySelector(".ticker").classList.toggle("paused");
  tickerToggle.setAttribute("aria-pressed", String(paused));
  tickerToggle.setAttribute("aria-label", paused ? "Play moving banner" : "Pause moving banner");
  tickerToggle.innerHTML = paused ? 'Play <span aria-hidden="true">▶</span>' : 'Pause <span aria-hidden="true">Ⅱ</span>';
});

const pageLinks = [...document.querySelectorAll(".page-nav [data-section]")];
function updatePageNav() {
  let current = "top";
  const threshold = Math.min(window.innerHeight * 0.3, 180);
  pageLinks.forEach(link => {
    const section = document.getElementById(link.dataset.section);
    if (section && section.getBoundingClientRect().top <= threshold) current = link.dataset.section;
  });
  pageLinks.forEach(link => {
    const active = link.dataset.section === current;
    link.classList.toggle("current", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updatePageNav, { passive: true });
window.addEventListener("resize", updatePageNav);
updatePageNav();

const sectionScrollToggle = document.querySelector("#section-scroll-toggle");
const sectionMotionToggle = document.querySelector("#section-motion-toggle");
const reducedMotionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let sectionScrollEnabled = true;
let motionPreference = null;
try { sectionScrollEnabled = localStorage.getItem("moto-section-scroll") !== "off"; } catch (_) {}
try { motionPreference = localStorage.getItem("moto-scroll-animation"); } catch (_) {}
let sectionMotionEnabled = motionPreference === null ? !reducedMotionPreference.matches : motionPreference === "on";
function updateSectionScrollToggle() {
  const state = sectionScrollEnabled ? "on" : "off";
  sectionScrollToggle.textContent = `Section scroll: ${state}`;
  sectionScrollToggle.setAttribute("aria-pressed", String(sectionScrollEnabled));
  sectionScrollToggle.setAttribute("aria-label", `Section scrolling is ${state}; turn ${sectionScrollEnabled ? "off" : "on"}`);
  const motionState = sectionMotionEnabled ? "on" : "off";
  sectionMotionToggle.textContent = `Motion: ${motionState}`;
  sectionMotionToggle.setAttribute("aria-pressed", String(sectionMotionEnabled));
  sectionMotionToggle.setAttribute("aria-label", `Section scroll animation is ${motionState}; turn ${sectionMotionEnabled ? "off" : "on"}`);
  sectionMotionToggle.disabled = !sectionScrollEnabled;
}
sectionScrollToggle.addEventListener("click", () => {
  sectionScrollEnabled = !sectionScrollEnabled;
  if (!sectionScrollEnabled) cancelSectionAnimation();
  try { localStorage.setItem("moto-section-scroll", sectionScrollEnabled ? "on" : "off"); } catch (_) {}
  updateSectionScrollToggle();
});
sectionMotionToggle.addEventListener("click", () => {
  sectionMotionEnabled = !sectionMotionEnabled;
  motionPreference = sectionMotionEnabled ? "on" : "off";
  if (!sectionMotionEnabled) cancelSectionAnimation();
  try { localStorage.setItem("moto-scroll-animation", motionPreference); } catch (_) {}
  updateSectionScrollToggle();
});
reducedMotionPreference.addEventListener("change", event => {
  if (motionPreference === null) {
    sectionMotionEnabled = !event.matches;
    if (!sectionMotionEnabled) cancelSectionAnimation();
    updateSectionScrollToggle();
  }
});
updateSectionScrollToggle();

let wheelBurst = false;
let wheelTimer;
let animationFrame = null;
function cancelSectionAnimation() {
  if (animationFrame !== null) cancelAnimationFrame(animationFrame);
  animationFrame = null;
}
function scrollToSection(target) {
  cancelSectionAnimation();
  if (!sectionMotionEnabled) {
    window.scrollTo({ top: target, behavior: "instant" });
    return;
  }
  const start = window.scrollY;
  let startTime;
  function animate(time) {
    if (startTime === undefined) startTime = time;
    const progress = Math.min((time - startTime) / 700, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    window.scrollTo({ top: start + (target - start) * eased, behavior: "instant" });
    animationFrame = progress < 1 ? requestAnimationFrame(animate) : null;
  }
  animationFrame = requestAnimationFrame(animate);
}
window.addEventListener("keydown", event => {
  if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) cancelSectionAnimation();
});
window.addEventListener("pointerdown", cancelSectionAnimation, { passive: true });
window.addEventListener("wheel", event => {
  const targetElement = event.target instanceof Element ? event.target : document.body;
  if (!sectionScrollEnabled || window.innerWidth < 1024 || !event.cancelable ||
      event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
      !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
      targetElement.closest("select, input, textarea, [contenteditable='true']")) return;

  for (let element = targetElement; element && element !== document.body; element = element.parentElement) {
    const overflow = getComputedStyle(element).overflowY;
    if (/(auto|scroll)/.test(overflow) && element.scrollHeight > element.clientHeight &&
        ((event.deltaY < 0 && element.scrollTop > 0) ||
         (event.deltaY > 0 && element.scrollTop + element.clientHeight < element.scrollHeight - 1))) return;
  }

  const position = window.scrollY;
  const listTop = document.querySelector("#bikes").getBoundingClientRect().top + position;
  if ((event.deltaY > 0 && position >= listTop - 8) ||
      (event.deltaY < 0 && position > listTop + 8)) return;

  const points = [
    { top: 0, content: document.querySelector(".hero") },
    ...[
      ["#licences", ".licence-footnote"],
      ["#buying", ".editorial-layout"],
      ["#best-part", ".closing-banner"],
      ["#bikes", null]
    ].map(([selector, content]) => ({
      top: document.querySelector(selector).getBoundingClientRect().top + position,
      content: content ? document.querySelector(content) : null
    }))
  ];
  const forward = event.deltaY > 0;
  const destinationIndex = forward
    ? points.findIndex(point => point.top > position + 8)
    : points.findLastIndex(point => point.top < position - 8);
  if (destinationIndex < 0) return;

  event.preventDefault();
  if (!wheelBurst && animationFrame === null) {
    const destination = points[destinationIndex].top;
    const height = window.innerHeight;
    const section = points[forward ? destinationIndex - 1 : destinationIndex];
    const visibleBottom = (forward ? position : section.top) + height;
    const contentBottom = section.content ? section.content.getBoundingClientRect().bottom + position : Infinity;
    const target = Math.abs(destination - position) <= height + 1 || contentBottom <= visibleBottom - 16
      ? destination
      : forward ? position + height * 0.88 : position - height * 0.88;
    scrollToSection(target);
  }
  wheelBurst = true;
  clearTimeout(wheelTimer);
  wheelTimer = setTimeout(() => { wheelBurst = false; }, 250);
}, { passive: false });

classButtons.forEach(button => button.addEventListener("click", () => setClass(button.dataset.class)));
typeFilter.addEventListener("change", renderBikes);
brandFilter.addEventListener("change", renderBikes);
document.querySelector("#reset-filters").addEventListener("click", () => {
  typeFilter.value = "all";
  brandFilter.value = "all";
  setClass("all");
  classButtons[0].focus();
});

document.querySelector("#photo-credits").innerHTML = bikes.map(bike =>
  `<li><a href="${bike.source}" target="_blank" rel="noopener noreferrer">${bike.photo}</a> by ${bike.author}, <a href="${bike.licenceUrl}" target="_blank" rel="noopener noreferrer">${bike.licenceName}</a>.</li>`
).join("");
renderBikes();
