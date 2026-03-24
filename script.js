const bays = [
  {
    id: "palm",
    name: "Palm Beach",
    kicker: "Aileler için eşsiz plaj ve havuz deneyimi",
    summary:
      "Dalgasız denizi, geniş kumsalı ve sıcak atmosferiyle çocuklu aileler için ideal resort sahnesi.",
    copy:
      "Palm Beach; plaj, havuz ve spa alanları arasında kolay geçiş sunduğu için bütüncül tatil kolaylığını öne çıkarıyor. Ailece rahat hareket edilen, güven veren ve neşeli bir kıyı deneyimi yaratıyor.",
    image:
      "https://fivebaysresort.com/wp-content/uploads/2025/12/five_bays_resort_palm_beach-1024x577.jpg",
    theme: ["Aile odağı", "Geniş kumsal", "Havuz + spa erişimi"],
    highlights: ["Dalgasız deniz", "Çocuk dostu atmosfer", "Bütüncül resort akışı"],
  },
  {
    id: "pearl",
    name: "Pearl Beach",
    kicker: "Kadınlara özel huzur ve özgürlük",
    summary:
      "Yalnızca kadınlara özel, mahremiyeti esas alan daha sakin ve rafine bir koy.",
    copy:
      "Pearl koyu; özel havuzu ve kumsalıyla özgürce denize girip güneşlenme imkanı sunarken rahatlık ile zarafeti aynı çerçevede yaşatıyor. Bu konsept, resort deneyiminin daha kişisel yüzünü öne çıkarıyor.",
    image:
      "https://fivebaysresort.com/wp-content/uploads/2025/12/five_bays_resort_pearl_beach-1024x577.jpg",
    theme: ["Mahremiyet", "Özel havuz", "Zarif atmosfer"],
    highlights: ["Kadınlara özel alan", "Sessiz ritim", "Özgür kullanım"],
  },
  {
    id: "motion",
    name: "Motion Beach",
    kicker: "Aktivite ve macera",
    summary:
      "Sahil sporları ve deniz aktivitelerini sevenler için tasarlanmış yüksek enerjili koy.",
    copy:
      "Plaj voleybolu, sörf ve jet ski gibi aktivitelerle spor ve eğlence aynı sahnede birleşiyor. Motion Beach, resort yaşamını yalnızca dinlenme değil hareket etme arzusu üzerinden de tanımlıyor.",
    image:
      "https://fivebaysresort.com/wp-content/uploads/2025/12/five-bays-resort-motion-beach-1024x577.jpg",
    theme: ["Su sporları", "Enerjik atmosfer", "Sosyal tempo"],
    highlights: ["Jet ski", "Sörf", "Plaj voleybolu"],
  },
  {
    id: "blue-green",
    name: "The Blue & The Green",
    kicker: "Mavi ve yeşilin eşsiz kombinasyonu",
    summary:
      "Doğal kaya havuzları, kristal lagün ve doğanın ritmine bırakılan daha keşif odaklı koylar.",
    copy:
      "Blue Beach'in doğal kaya havuzları ve kristal berraklığındaki lagünü ile Green Beach'in sakin doğa hissi, gün batımında tek bir keşif deneyimine dönüşüyor. Kalp şeklindeki siluetler ve kayalık oluşumlar sahneye karakter katıyor.",
    image:
      "https://fivebaysresort.com/wp-content/uploads/2025/12/five_bays_resort_blue_green_beach-1024x577.jpg",
    theme: ["Lagün", "Doğa ritmi", "Keşif hissi"],
    highlights: ["Doğal kaya havuzları", "Gün batımı", "Sakin sahil deneyimi"],
  },
  {
    id: "club",
    name: "Five Bays Club",
    kicker: "Resort deneyiminin yatırım boyutu",
    summary:
      "Tatili yalnızca konaklama olarak değil, uzun vadeli erişim ve avantaj modeli olarak sunuyor.",
    copy:
      "Five Bays Club, resort anlatısına sahiplik ve süreklilik ekliyor. Burada deneyim yalnızca bugünle sınırlı değil; seçilen villa tipi, oda tipi ve sezon kombinasyonuyla geleceğe taşınıyor.",
    image:
      "https://fivebaysresort.com/wp-content/uploads/2025/12/five-bays-resort-investment-1024x577.jpg",
    theme: ["20 yıl", "Esnek planlama", "Kontenjan modeli"],
    highlights: ["1 kontenjan = yılda 1 hafta", "Sezon geçişleri", "Sınırlı sayı"],
  },
];

const suites = [
  {
    id: "garden-suite",
    name: "Garden Suite",
    size: "60 m² + 50 m² bahçe alanı",
    teaser: "Doğayla iç içe, çocuklar için güvenli dış alan.",
    copy:
      "Toprağa yakın kalmak isteyenler için tasarlanan Garden Suite; geniş bahçesi, ferah yaşam alanı ve resort içinde daha sakin bir yerleşim hissiyle öne çıkıyor.",
    image:
      "https://fivebaysresort.com/wp-content/uploads/2025/12/five-bays-resort-bedroom-garden-1024x578.jpg",
    points: ["Bahçeli kullanım", "Aileler için güvenli alan", "Doğa ile yakın temas"],
  },
  {
    id: "seaview-suite",
    name: "Seaview Suite",
    size: "65 m²",
    teaser: "Manzara tutkunları için geniş teraslı deniz sahnesi.",
    copy:
      "İki yatak odası, geniş salonu, mutfağı ve hem salon hem yatak odasından erişilen terasıyla Seaview Suite; resort hayatını manzara merkezli yaşayan ailelere hitap ediyor.",
    image:
      "https://fivebaysresort.com/wp-content/uploads/2025/12/five-bays-resort-balcony-seaview-1024x577.jpg",
    points: ["Geniş teras", "İki yatak odası", "Deniz odaklı yerleşim"],
  },
  {
    id: "junior-seaview-suite",
    name: "Junior Seaview Suite",
    size: "67 m²",
    teaser: "Çiftler ve küçük aileler için çift cepheli manzara.",
    copy:
      "Yatak odası, ferah oturma alanı ve banyosuyla tasarlanan bu süit; iki cephedeki balkonlar sayesinde aynı anda hem deniz hem dağ manzarasını deneyime katıyor.",
    image:
      "https://fivebaysresort.com/wp-content/uploads/2025/12/five-bays-resort-balcony-jr-seaview-1024x577.jpg",
    points: ["Çift cephe balkon", "Kompakt ama ferah plan", "Çiftler için ideal ölçek"],
  },
  {
    id: "garden-duplex-suite",
    name: "Garden Duplex Suite",
    size: "120 m² + 50 m² bahçe alanı",
    teaser: "Kalabalık aileler için iki katlı, geniş ve bahçeli yaşam.",
    copy:
      "Üç yatak odası, her katta banyosu ve tam donanımlı mutfağıyla Garden Duplex Suite; villa hissini resort servisleriyle birleştiren en cömert seçeneklerden biri.",
    image:
      "https://fivebaysresort.com/wp-content/uploads/2025/12/five-bays-resort-bedroom-garden-duplex-1024x577.jpg",
    points: ["İki katlı mimari", "Üç yatak odası", "Kalabalık ailelere uygun plan"],
  },
];

const baySelector = document.querySelector("[data-bay-selector]");
const bayImage = document.querySelector("[data-bay-image]");
const bayKicker = document.querySelector("[data-bay-kicker]");
const bayTitle = document.querySelector("[data-bay-title]");
const bayCopy = document.querySelector("[data-bay-copy]");
const bayTheme = document.querySelector("[data-bay-theme]");
const bayHighlights = document.querySelector("[data-bay-highlights]");

const suiteTabs = document.querySelector("[data-suite-tabs]");
const suiteImage = document.querySelector("[data-suite-image]");
const suiteSize = document.querySelector("[data-suite-size]");
const suiteTitle = document.querySelector("[data-suite-title]");
const suiteCopy = document.querySelector("[data-suite-copy]");
const suitePoints = document.querySelector("[data-suite-points]");

const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const contactForm = document.querySelector("[data-contact-form]");
const formSuccess = document.querySelector("[data-form-success]");

function renderTagList(container, items) {
  container.innerHTML = "";

  items.forEach((item) => {
    const tag = document.createElement("span");
    tag.textContent = item;
    container.appendChild(tag);
  });
}

function renderBayButtons(activeId) {
  baySelector.innerHTML = "";

  bays.forEach((bay) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = bay.id === activeId ? "is-active" : "";
    button.setAttribute("data-bay-id", bay.id);
    button.innerHTML = `<strong>${bay.name}</strong><span>${bay.summary}</span>`;
    button.addEventListener("click", () => setActiveBay(bay.id));
    baySelector.appendChild(button);
  });
}

function setActiveBay(activeId) {
  const activeBay = bays.find((bay) => bay.id === activeId) ?? bays[0];

  renderBayButtons(activeBay.id);
  bayImage.src = activeBay.image;
  bayImage.alt = `${activeBay.name} görseli`;
  bayKicker.textContent = activeBay.kicker;
  bayTitle.textContent = activeBay.name;
  bayCopy.textContent = activeBay.copy;
  renderTagList(bayTheme, activeBay.theme);
  renderTagList(bayHighlights, activeBay.highlights);
}

function renderSuiteButtons(activeId) {
  suiteTabs.innerHTML = "";

  suites.forEach((suite) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = suite.id === activeId ? "is-active" : "";
    button.setAttribute("data-suite-id", suite.id);
    button.innerHTML = `<strong>${suite.name}</strong><span>${suite.teaser}</span>`;
    button.addEventListener("click", () => setActiveSuite(suite.id));
    suiteTabs.appendChild(button);
  });
}

function setActiveSuite(activeId) {
  const activeSuite = suites.find((suite) => suite.id === activeId) ?? suites[0];

  renderSuiteButtons(activeSuite.id);
  suiteImage.src = activeSuite.image;
  suiteImage.alt = `${activeSuite.name} iç mekân görseli`;
  suiteSize.textContent = activeSuite.size;
  suiteTitle.textContent = activeSuite.name;
  suiteCopy.textContent = activeSuite.copy;
  renderTagList(suitePoints, activeSuite.points);
}

function setupRevealObserver() {
  const revealItems = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function setupHeaderState() {
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 20);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function setupMenu() {
  if (!menuToggle) return;

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    nav.classList.toggle("is-open", !isExpanded);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });
}

function setupForm() {
  if (!contactForm) return;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    formSuccess.hidden = false;
    contactForm.reset();
  });
}

function scrollToRequestedSection() {
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("focus") || window.location.hash.replace("#", "");

  if (!requestedId) {
    return;
  }

  window.addEventListener(
    "load",
    () => {
      window.setTimeout(() => {
        const target = document.getElementById(requestedId);

        if (!target) {
          return;
        }

        document.documentElement.style.scrollBehavior = "auto";
        target.scrollIntoView({ block: "start" });
        window.setTimeout(() => {
          document.documentElement.style.scrollBehavior = "";
        }, 50);
      }, 200);
    },
    { once: true }
  );
}

setActiveBay(bays[0].id);
setActiveSuite(suites[0].id);
setupRevealObserver();
setupHeaderState();
setupMenu();
setupForm();
scrollToRequestedSection();
