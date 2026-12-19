/* Nasif Rafidi — portfolio interactions. Zero external JavaScript dependencies. */

const CREDENTIALS = [
  {
    id: "iccit-2026-1383", title: "IEEE ICCIT 2026 — SothikPay SMS Fraud Detection",
    issuer: "IEEE Bangladesh Section · 29th International Conference on Computer and Information Technology", date: "18–20 December 2026", year: "2026", category: "research",
    kind: "Certificate of presentation", idNumber: "Paper ID 1383",
    description: "I co-authored Paper 1383, ‘SothikPay: A Deployable Hybrid Architecture for Bilingual and Code-Mixed SMS Fraud Detection in Bangladesh’. The paper was presented at IEEE ICCIT 2026 at the Long Beach Hotel in Cox’s Bazar, Bangladesh.",
    thumbnail: "iccit-2026-1383.webp", original: "ICCIT 2026 Certificate.pdf"
  },
  {
    id: "i-coste-2026-4989", title: "IEEE i-COSTE 2026 — Off-Grid Hybrid Power",
    issuer: "12th IEEE International Conference on Sustainable Technology and Engineering", date: "1–3 November 2026", year: "2026", category: "research",
    kind: "Certificate of presentation", idNumber: "IEEE_i-COSTE_2026_4989",
    description: "I co-authored Paper 4989, ‘A Machine-Learning Surrogate Framework for Designing and Optimizing the Char Nizam Off-Grid Hybrid Power System in Bangladesh’. The paper was presented at IEEE i-COSTE 2026 in Cox’s Bazar, Bangladesh.",
    thumbnail: "i-coste-2026-4989.webp", original: "IEEE_i-COSTE_2026_4989.pdf"
  },
  {
    id: "csde-2026-4324", title: "IEEE CSDE 2026 — Supply Chain Forecasting",
    issuer: "11th IEEE Asia-Pacific Conference on Computer Science and Data Engineering", date: "1–3 November 2026", year: "2026", category: "research",
    kind: "Certificate of presentation", idNumber: "IEEE_CSDE_2026_4324",
    description: "I co-authored Paper 4324, ‘Blockchain-Assisted Temporal Graph Learning for Trustworthy Supply Chain Forecasting: A Bangladesh Case Study’. The paper was presented at IEEE CSDE 2026 in Cox’s Bazar, Bangladesh.",
    thumbnail: "csde-2026-4324.webp", original: "IEEE_CSDE_2026_4324.pdf"
  },
  {
    id: "csde-2026-4820", title: "IEEE CSDE 2026 — Blockchain Risk Scoring",
    issuer: "11th IEEE Asia-Pacific Conference on Computer Science and Data Engineering", date: "1–3 November 2026", year: "2026", category: "research",
    kind: "Certificate of presentation", idNumber: "IEEE_CSDE_2026_4820",
    description: "I co-authored Paper 4820, ‘A Trust-Weighted Blockchain Framework Coupling AI-Driven Risk Scoring with Bounded Sybil-Resistant Stake Economics’. The paper was presented at IEEE CSDE 2026 in Cox’s Bazar, Bangladesh.",
    thumbnail: "csde-2026-4820.webp", original: "IEEE_CSDE_2026_4820.pdf"
  },
  {
    id: "aiub-poster-award-2026", title: "Interdisciplinary Research Poster Competition — Second Runner-Up",
    issuer: "AIUB Research and Development Club", date: "26 November 2026", year: "2026", category: "research",
    kind: "Certificate of achievement", idNumber: "",
    description: "Awarded to Md. Nasif Rafidi for placing second runner-up in the 2026 Interdisciplinary Research Poster Competition.",
    thumbnail: "aiub-poster-award-2026.webp", original: "Md. Nasif Rafidi (1).pdf"
  },
  {
    id: "aspire-leaders", title: "Aspire Leaders Program — Complete Program",
    issuer: "Aspire Institute", date: "November 2024", year: "2024", category: "leadership",
    kind: "Certificate of completion", idNumber: "",
    description: "Completed all stages of the 2024 Aspire Leaders Program, including its leadership coursework and development activities. The final certificate records 30 hours of coursework.",
    thumbnail: "aspire-leaders-2024.webp", original: "aspire-leaders-2024.pdf"
  },
  {
    id: "data-bootcamp", title: "Data Analyst Job Ready Bootcamp",
    issuer: "Data Solution 360", date: "24 October 2026", year: "2026", category: "technical",
    kind: "Certificate of achievement", idNumber: "DS360DABC2624MNR4",
    description: "Six-month program (Batch 2524) covering Excel, SQL, Power BI, Python, statistics, data cleaning, visualization and process optimization.",
    thumbnail: "data-analyst-bootcamp.webp", original: "data-analyst-bootcamp.pdf"
  },
  {
    id: "omlet-2026", title: "IEEE OMLET 2026 — Photonics Research Presentation",
    issuer: "IEEE OMLET 2026", date: "29–31 October 2026", year: "2026", category: "research",
    kind: "Certificate of presentation", idNumber: "Paper ID 878",
    description: "Co-authored Paper 878, 'Simulation of a Dispersion-Engineered As2S3 Hollow-Defect Fiber Supercontinuum for Broadband Mid-Infrared Chemical-Marker Screening.' The certificate records the paper as accepted and presented at the 2026 IEEE International Conference on Optics, Machine Learning and Emerging Technology (OMLET), held on 29–31 October 2026 in Nairobi, Kenya.",
    thumbnail: "omlet-2026-presentation.webp", original: "OMLET-2026-Certificate-878.pdf"
  },
  {
    id: "qpain-2026", title: "IEEE QPAIN 2026 — Research Presentation",
    issuer: "IEEE Photonics Society Bangladesh Chapter / QPAIN 2026", date: "16–18 April 2026", year: "2026", category: "research",
    kind: "Certificate of presentation", idNumber: "Paper ID 2002",
    description: "Presentation of the co-authored paper 'Cache-Aware Generative NLP: Reducing Latency in Large-Scale Multilingual Systems' at QPAIN 2026, hosted at CUET, Chattogram.",
    thumbnail: "qpain-2026-presentation.webp", original: "qpain-2026-presentation.pdf"
  },
  {
    id: "icca-2026", title: "ICCA 2026 — Healthcare Research Presentation",
    issuer: "4th International Conference on Computing Advancements (ICCA)", date: "15–16 October 2026", year: "2026", category: "research",
    kind: "Certificate of presentation", idNumber: "icca2026-presenter-360",
    description: "Presented Paper 360, 'A Cost-Effective Smart Healthcare System to Automatically Log Medications and Support Patient Adherence,' at the 4th International Conference on Computing Advancements on 15–16 October 2026, with affiliation to American International University-Bangladesh. The presentation certificate was issued on 16 October 2026.",
    thumbnail: "icca-2026-presentation.webp", original: "icca-2026-presentation.pdf"
  },
  {
    id: "iconeect-2026-sharp", title: "iCONEECT 2026 — SHARP Research Presentation",
    issuer: "Premier University · iCONEECT 2026", date: "25–26 September 2026", year: "2026", category: "research",
    kind: "Certificate of presentation", idNumber: "Paper ID 271",
    description: "Presented Paper 271, 'SHARP: Content-Fingerprint Anchoring for Self-Healing File-Reference Resolution Across Local and Cloud Storage,' at iCONEECT 2026, held at Premier University, Chattogram, Bangladesh, on 25–26 September 2026.",
    thumbnail: "iconeect-2026-sharp-presentation.webp", original: "iconeect-2026-sharp-presentation.pdf"
  },
  {
    id: "iconeect-2026-sharp-appreciation", title: "iCONEECT 2026 — SHARP Research Appreciation",
    issuer: "Premier University · iCONEECT 2026", date: "25–26 September 2026", year: "2026", category: "research",
    kind: "Certificate of appreciation", idNumber: "Paper ID 271",
    description: "Recognition as a co-author of Paper 271, 'SHARP: Content-Fingerprint Anchoring for Self-Healing File-Reference Resolution Across Local and Cloud Storage.' This certificate of appreciation names the author team for research accepted and presented at iCONEECT 2026, held at Premier University, Chattogram, Bangladesh, on 25–26 September 2026.",
    thumbnail: "iconeect-2026-sharp-appreciation.webp", original: "iconeect-2026-sharp-appreciation.pdf"
  },
  {
    id: "iconeect-2026-clusterflow", title: "iCONEECT 2026 — ClusterFlow Research Appreciation",
    issuer: "Premier University · iCONEECT 2026", date: "25–26 September 2026", year: "2026", category: "research",
    kind: "Certificate of appreciation", idNumber: "Paper ID 272",
    description: "Co-authored Paper 272, 'ClusterFlow: A Temporal Measurement-Based Quantum Computing Simulation Framework for Resource-Optimized and Loss-Aware Cluster-State Subroutines.' The certificate recognizes the author team for research accepted and presented at iCONEECT 2026, held at Premier University, Chattogram, Bangladesh, on 25–26 September 2026.",
    thumbnail: "iconeect-2026-clusterflow-appreciation.webp", original: "iconeect-2026-clusterflow-appreciation.pdf"
  },
  {
    id: "icei-2026", title: "ICEI 2026 — Conference Participation",
    issuer: "Bangladesh Electronics and Informatics Society (BEIS)", date: "7–8 May 2026", year: "2026", category: "events",
    kind: "Certificate of participation", idNumber: "",
    description: "Participated in the International Conference on Electronics and Informatics 2026 (ICEI 2026), organized by the Bangladesh Electronics and Informatics Society at the Atomic Energy Centre, Dhaka, on 7–8 May 2026, with affiliation to American International University-Bangladesh.",
    thumbnail: "icei-2026-participation.webp", original: "icei-2026-participation.pdf"
  },
  {
    id: "ieee-membership-2026", title: "IEEE Student Membership — 2026",
    issuer: "IEEE · Bangladesh Section", date: "Valid through 31 December 2026", year: "2026", category: "membership",
    kind: "Student membership card", idNumber: "101007666",
    description: "IEEE Student Member in the Bangladesh Section for the 2026 membership year. The digital membership card records member number 101007666 and is valid through 31 December 2026.",
    thumbnail: "ieee-membership-2026.webp", original: "ieee-membership-2026.pdf"
  },
  {
    id: "kaggle-ml", title: "Intro to Machine Learning",
    issuer: "Kaggle Learn", date: "22 February 2025", year: "2025", category: "technical",
    kind: "Certificate of completion", idNumber: "",
    description: "Completion of Kaggle's introductory machine learning course, building a foundation in data-driven predictive modeling.",
    thumbnail: "kaggle-intro-machine-learning.webp", original: "kaggle-intro-machine-learning.png"
  },
  {
    id: "industry-5", title: "From Industry 4.0 to Industry 5.0",
    issuer: "Birmingham City University / AIUB · British Council-funded project", date: "11 September 2025", year: "2025", category: "technical",
    kind: "Certificate of participation", idNumber: "",
    description: "Capacity-building training on human-centric digital manufacturing, delivered by Dr. Muhammad Adnan of Birmingham City University as part of a British Council-funded TNE Exploratory Grant project.",
    thumbnail: "industry-5-training.webp", original: "industry-5-training.pdf"
  },
  {
    id: "unreal-engine", title: "App Development with Unreal Engine 5",
    issuer: "Programmee", date: "12 January 2025", year: "2025", category: "technical",
    kind: "Certificate of completion · Distinction", idNumber: "",
    description: "Certificate recognizing completion of an Unreal Engine 5 app development course with distinction.",
    thumbnail: "unreal-engine-5.webp", original: "unreal-engine-5.png"
  },
  {
    id: "rsbru-2026", title: "RSBRU International Research Summit 2026",
    issuer: "Research Society — Begum Rokeya University", date: "15 January 2026", year: "2026", category: "research",
    kind: "Certificate of appreciation", idNumber: "",
    description: "Recognition for presenting a paper as an author at the RSBRU International Research Summit 2026.",
    thumbnail: "rsbru-2026-research.webp", original: "rsbru-2026-research.pdf"
  },
  {
    id: "static-pitch", title: "Static Pitch Finalist — Research Symposium 2.0",
    issuer: "IEOM Society AUST Student Chapter", date: "2026", year: "2026", category: "research",
    kind: "Certificate of appreciation", idNumber: "",
    description: "Recognition as a Static Pitch finalist at Research Symposium 2.0, participating as a member of Team Oblivion.",
    thumbnail: "static-pitch-finalist.webp", original: "static-pitch-finalist.png"
  },
  {
    id: "icai-ambassador", title: "ICAI 2025 — Event Ambassador",
    issuer: "IEEE Systems Council BUBT Student Branch Chapter", date: "6–7 September 2025", year: "2025", category: "leadership",
    kind: "Certificate of appreciation", idNumber: "",
    description: "Recognized for serving as an ambassador and helping promote and coordinate the International Congress on Artificial Intelligence (ICAI 2025).",
    thumbnail: "icai-2025-ambassador.webp", original: "icai-2025-ambassador.pdf"
  },
  {
    id: "icai-participant", title: "ICAI 2025 — Congress Participation",
    issuer: "IEEE Systems Council BUBT Student Branch Chapter", date: "6–7 September 2025", year: "2025", category: "events",
    kind: "Certificate of participation", idNumber: "",
    description: "Participation in the two-day International Congress on Artificial Intelligence (ICAI 2025).",
    thumbnail: "icai-2025-participation.webp", original: "icai-2025-participation.pdf"
  },
  {
    id: "july-hackathon", title: "July Hackathon 2026 — Team Big Brain",
    issuer: "JRA Foundation", date: "28–31 July 2026", year: "2026", category: "events",
    kind: "Certificate of participation", idNumber: "",
    description: "Participation as a member of Team Big Brain in the 72-hour July Hackathon 2026 online build sprint.",
    thumbnail: "july-hackathon-2026.webp", original: "july-hackathon-2026.pdf"
  },
  {
    id: "aspire-module-1", title: "Aspire Leaders — Module 1",
    issuer: "Aspire Institute", date: "2024", year: "2024", category: "leadership",
    kind: "Learning badge", idNumber: "",
    description: "Completed Module 1: Personal and Professional Development of the 2024 Aspire Leaders Program, including 15 hours of participation.",
    thumbnail: "aspire-module-1.webp", original: "aspire-module-1.pdf"
  },
  {
    id: "aspire-module-2", title: "Aspire Leaders — Module 2",
    issuer: "Aspire Institute", date: "2024", year: "2024", category: "leadership",
    kind: "Learning badge", idNumber: "",
    description: "Completed Module 2: World-Class Educator-Led Masterclasses of the 2024 Aspire Leaders Program, with at least five hours of participation.",
    thumbnail: "aspire-module-2.webp", original: "aspire-module-2.pdf"
  },
  {
    id: "aspire-module-3", title: "Aspire Leaders — Module 3",
    issuer: "Aspire Institute", date: "2024", year: "2024", category: "leadership",
    kind: "Learning badge", idNumber: "",
    description: "Completed Module 3: Aspire Horizons Course of the 2024 Aspire Leaders Program, with 20 hours of participation.",
    thumbnail: "aspire-module-3.webp", original: "aspire-module-3.pdf"
  }
];

const categoryLabel = {
  technical: "Technical & Data",
  research: "Research",
  leadership: "Leadership",
  events: "Events & Community",
  membership: "Memberships"
};

const certRoot = "./assets/certificates/";
const grid = document.getElementById("certificate-grid");
const search = document.getElementById("certificate-search");
const buttons = [...document.querySelectorAll("[data-filter]")];
const dialog = document.getElementById("certificate-dialog");
let activeFilter = "all";

document.documentElement.classList.add("js-ready");
document.getElementById("certificate-total").textContent = CREDENTIALS.length;
document.getElementById("all-count").textContent = CREDENTIALS.length;
document.getElementById("year").textContent = new Date().getFullYear();

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, ch =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]
  );
}

function renderCertificates() {
  const term = search.value.toLowerCase().trim();
  const shown = CREDENTIALS.filter(item => {
    const categoryMatch = activeFilter === "all" || item.category === activeFilter;
    const matchesText = [item.title, item.issuer, item.kind, item.date, item.year, item.idNumber, item.description]
      .join(" ").toLowerCase().includes(term);
    return categoryMatch && matchesText;
  });

  grid.innerHTML = shown.map((item, i) => `
    <button class="certificate-card" type="button" data-certificate-id="${item.id}" aria-label="View credential: ${escapeText(item.title)}">
      <div class="certificate-preview">
        <span class="certificate-card-num">${String(i + 1).padStart(2, "0")}</span>
        <span class="certificate-open-icon" aria-hidden="true">↗</span>
        <img src="${certRoot + item.thumbnail}" alt="Preview of ${escapeText(item.title)} document" loading="lazy">
      </div>
      <div class="certificate-info">
        <div class="certificate-tagline"><span>${escapeText(categoryLabel[item.category])}</span><span>${item.year}</span></div>
        <h3>${escapeText(item.title)}</h3>
        <p class="certificate-issuer">${escapeText(item.issuer)}</p>
        <div class="certificate-info-footer"><span>ORIGINAL DOCUMENT</span><span>INSPECT ↗</span></div>
      </div>
    </button>
  `).join("");

  document.getElementById("result-count").textContent = `${shown.length} ${shown.length === 1 ? "credential" : "credentials"}`;
  document.getElementById("empty-certificates").hidden = shown.length > 0;
}

function openCertificate(id) {
  const certificate = CREDENTIALS.find(item => item.id === id);
  if (!certificate) return;
  const position = CREDENTIALS.indexOf(certificate) + 1;

  document.getElementById("dialog-image").src = certRoot + certificate.thumbnail;
  document.getElementById("dialog-image").alt = "Document preview: " + certificate.title;
  document.getElementById("dialog-title").textContent = certificate.title;
  document.getElementById("dialog-index").textContent = String(position).padStart(2, "0") + " / " + CREDENTIALS.length;
  document.getElementById("dialog-type").textContent = certificate.kind.toUpperCase();
  document.getElementById("dialog-description").textContent = certificate.description;
  document.getElementById("dialog-issuer").textContent = certificate.issuer;
  document.getElementById("dialog-date").textContent = certificate.date;
  document.getElementById("dialog-id-wrap").hidden = !certificate.idNumber;
  document.getElementById("dialog-id").textContent = certificate.idNumber;
  document.getElementById("dialog-document").href = certRoot + certificate.original;
  dialog.showModal();
  document.body.style.overflow = "hidden";
}

function closeCertificate() {
  if (dialog.open) dialog.close();
  document.body.style.overflow = "";
}

grid.addEventListener("click", event => {
  const card = event.target.closest("[data-certificate-id]");
  if (card) openCertificate(card.dataset.certificateId);
});

document.querySelectorAll("[data-open-certificate]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openCertificate(link.dataset.openCertificate);
  });
});

buttons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    buttons.forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderCertificates();
  });
});

search.addEventListener("input", renderCertificates);
document.getElementById("modal-close").addEventListener("click", closeCertificate);
dialog.addEventListener("click", event => {
  if (event.target === dialog) closeCertificate();
});
dialog.addEventListener("close", () => { document.body.style.overflow = ""; });
renderCertificates();

/* Mobile navigation */
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  mobileMenu.classList.remove("open");
  mobileMenu.inert = true;
}
menuToggle.addEventListener("click", () => {
  const opened = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!opened));
  menuToggle.setAttribute("aria-label", opened ? "Open menu" : "Close menu");
  mobileMenu.classList.toggle("open", !opened);
  mobileMenu.inert = opened;
});
mobileMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

/* Scroll treatment */
const header = document.getElementById("site-header");
const progress = document.getElementById("reading-progress");
function handleScroll() {
  header.classList.toggle("scrolled", scrollY > 25);
  const scrollable = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${scrollable > 0 ? (scrollY / scrollable) * 100 : 0}%`;
}
window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

const revealObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  }
}, { rootMargin: "0px 0px -20px 0px", threshold: .06 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll(".desktop-nav a").forEach(link =>
      link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id)
    );
  });
}, { rootMargin: "-30% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));

/* Stacked contours give the project illustrations depth without extra render loops. */
const signal = document.querySelector(".finance-chart #signal");
const cross = document.querySelector(".health-cross #cross-face");

function layerCopies(shape, count, attributes) {
  const layers = document.createDocumentFragment();
  for (let i = count; i > 0; --i) {
    const layer = document.createElementNS("http://www.w3.org/2000/svg", "use");
    layer.setAttribute("href", "#" + shape.id);
    for (const [name,value] of Object.entries(attributes(i))) layer.setAttribute(name, value);
    layers.appendChild(layer);
  }
  shape.before(layers);
}

layerCopies(signal, 15, i => ({
  transform: "translate(" + (i * 4.5) + " " + (-i * 3.2) + ")",
  opacity: .52 - i * .03, "stroke-width": 1.7
}));
layerCopies(cross, 18, i => ({ x: -i, y: i * .7, fill: "url(#cross-side)" }));

// Project a stylized valley into the flood research illustration, far to near.
const terrain = document.querySelector(".flood-terrain");
for (let row = 0; row < 38; ++row) {
  const z = row/37;
  const river = 286 + 65 * Math.sin(z*7);
  let path = "M-220 340";
  for (let x = -220; x <= 820; x += 5) {
    const d = (x-river)/100;
    const peaks = Math.exp(-((d+1.5)**2)) + .85 * Math.exp(-((d-1.9)**2));
    const ridge = .78 + .14*Math.cos(d*5+z*9) + .08*Math.sin(x*.13-z*12);
    const y = 120 + z * 195 - peaks * ridge * (130 - 60*z);
    path += "L" + x + " " + y.toFixed(1);
  }
  const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
  line.setAttribute("d", path + "L820 340");
  line.setAttribute("stroke-opacity", .75 - z * .54);
  terrain.appendChild(line);
}

/* Use delegated events so filtered certificate cards work too. */
const tiltPreference = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
const tiltTargets = ".project-card, .certificate-card, .crest-photo";
let activeCard = null;

function clearTilt() {
  if (!activeCard) return;
  for (const name of ["--tilt-x", "--tilt-y", "--shine-x", "--shine-y"]) {
    activeCard.style.removeProperty(name);
  }
  activeCard = null;
}

document.addEventListener("pointermove", event => {
  if (!tiltPreference.matches || event.pointerType === "touch") return;
  const card = event.target.closest(tiltTargets);
  if (card !== activeCard) clearTilt();
  if (!card) return;
  activeCard = card;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  const angle = card.matches(".certificate-card") ? 16 : 8;
  card.style.setProperty("--tilt-x", (0.5 - y) * angle + "deg");
  card.style.setProperty("--tilt-y", (x - 0.5) * angle + "deg");
  card.style.setProperty("--shine-x", x * 100 + "%");
  card.style.setProperty("--shine-y", y * 100 + "%");
});
document.addEventListener("pointerleave", clearTilt);
window.addEventListener("blur", clearTilt);
tiltPreference.addEventListener("change", clearTilt);
