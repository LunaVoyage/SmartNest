/* =====================================
   SMARTNEST - SHARED WEBSITE COMPONENTS
===================================== */

const currentPage = (window.location.pathname.split("/").pop() || "index")
  .replace(".html", "")
  .toLowerCase();

const translations = {
  en: {
    nav: { home: "Home", devices: "Devices", programs: "Smart Programs", installation: "Installation", contact: "Contact" },
    footer: {
  tagline: "Making everyday living smarter, simpler and safer.",
  rights: "All rights reserved.",
  quickLinks: "Quick Links",
  support: "Support",
  helpCenter: "Help Center",
  faqs: "FAQs"
},
    meta: {
      title: { index: "SmartNest | Make Your Home Smarter", devices: "Smart Devices | SmartNest", programs: "Smart Programs | SmartNest", 404: "Page Not Found | SmartNest", contact: "Contact Us | SmartNest" },
      description: {
        index: "Discover smarter home living with SmartNest. Explore smart devices, home automation programs and installation services.",
        devices: "Explore SmartNest smart lighting, climate control, security and appliances for a smarter home.",
        programs: "Discover SmartNest automation routines. Create personalized morning, away and nighttime routines for a smarter home.",
        contact: "Get in touch with SmartNest. Send us a message about smart home devices and automation.",
        404: "The page you're looking for isn't available. Return to SmartNest and explore smarter living."
      }
    },
    notFound: {
  eyebrow: "PAGE NOT FOUND",
  title: "Oops! This page isn't connected.",
  text: "The page you're looking for may have moved, or it may not be available yet. Let's get you back to a smarter place.",
  button: "Back to Home"
},
    common: { learnMore: "Learn More" },
    home: {
      devicesAlt: "Smart home devices", programsAlt: "Smart home automation programs", installationAlt: "Professional smart home installation",
      heroTitle: "Make Your Home Smarter.",
      heroText: "Discover smart solutions that make everyday living more comfortable, convenient, and secure.",
      heroButton: "Start Exploring", devicesTitle: "Smart Devices",
      devicesText: "Discover smart devices designed to make everyday life easier. From lighting and climate control to security and appliances, find the right solutions for your home.",
      programsTitle: "Smart Programs",
      programsText: "Bring your devices together with intelligent automation. Create daily routines, customize your environment, and enjoy a home that adapts to your needs.",
      installationTitle: "Professional Installation",
      installationText: "Get started with confidence. Our installation services help you set up your smart home devices and connect everything smoothly, making your transition to smarter living simple."
    },

contact: {
  title: "Get in Touch",
  intro: "Have a question about SmartNest? Send us a message and we'll get back to you.",
  nameLabel: "Your Name",
  namePlaceholder: "Enter your name",
  emailLabel: "Email Address",
  emailPlaceholder: "Enter your email address",
  subjectLabel: "Subject",
  subjectPlaceholder: "What is your message about?",
  messageLabel: "Message",
  messagePlaceholder: "Write your message here...",
  submit: "Send Message",
  sending: "Sending your message...",
  success: "Your message has been sent successfully!",
  error: "Something went wrong. Please try again later."
},

    devices: {
      lightingAlt: "Warm ambient lighting in a modern living room.", climateAlt: "Smart thermostat mounted on a wall.", securityAlt: "White indoor security camera.", appliancesAlt: "Modern kitchen with household appliances.",
      heroTitle: "Smart Devices. Better Living.",
      heroText: "Explore connected devices designed to make your home more comfortable, convenient, and secure.", heroButton: "Browse Devices",
      lightingTitle: "Smart Lighting", lightingText: "Set the perfect atmosphere with smart lighting solutions. Adjust brightness, create schedules, and control your lights effortlessly to make everyday living more comfortable.", lightingButton: "Explore Lighting",
      climateTitle: "Climate Control", climateText: "Keep your home comfortable throughout the day with smart climate solutions. Adjust temperatures, create schedules, and manage your environment while making energy use more efficient.", climateButton: "Explore Climate",
      securityTitle: "Smart Security", securityText: "Keep your home and loved ones protected with smart security solutions. Monitor your surroundings, receive instant alerts, and stay connected to your home wherever you are.", securityButton: "Explore Security",
      appliancesTitle: "Smart Appliances", appliancesText: "Make everyday household tasks simpler with smart appliances. Monitor your devices, manage their functions remotely, and bring more convenience to your daily routines.", appliancesButton: "Explore Appliances"
    },
    programs: {
      morningAlt: "Bright modern living room in morning light", awayAlt: "Modern home exterior at dusk", nightAlt: "Cozy bedroom with warm bedside lighting",
      heroTitle: "Smarter Routines. Simpler Living.",
      heroText: "Connect your smart devices and create personalized routines that fit your lifestyle. Automate everyday tasks and enjoy a home that works smarter for you.", heroButton: "Explore Programs",
      morningTitle: "Morning Routine", morningText: "Start your day effortlessly with a personalized morning routine. Gradually brighten your lights, adjust the room temperature, and prepare your home for the day ahead.",
      exploreRoutine: "Explore Routine", awayTitle: "Away Mode", awayText: "Leave home with peace of mind. Automatically turn off unnecessary lights, adjust your climate settings, and activate your security devices whenever you head out.",
      nightTitle: "Good Night", nightText: "End your day with a relaxing routine. Turn off selected lights, create a comfortable sleeping environment, and activate nighttime security settings automatically.",
      howTitle: "How It Works", chooseTitle: "Choose Devices", chooseText: "Select the connected devices you want to use in your smart home.",
      setTitle: "Set Your Routine", setText: "Customize when and how your devices work together to fit your lifestyle.",
      enjoyTitle: "Enjoy Automation", enjoyText: "Let SmartNest handle everyday tasks while you enjoy a smarter home."
    }
  },
  tr: {
    nav: { home: "Ana Sayfa", devices: "Cihazlar", programs: "Akıllı Programlar", installation: "Kurulum", contact: "İletişim" },
    footer: {
  tagline: "Günlük yaşamı daha akıllı, kolay ve güvenli hale getiriyoruz.",
  rights: "Tüm hakları saklıdır.",
  quickLinks: "Hızlı Bağlantılar",
  support: "Destek",
  helpCenter: "Yardım Merkezi",
  faqs: "Sıkça Sorulan Sorular"
},
    meta: {
      title: { index: "SmartNest | Evinizi Daha Akıllı Hale Getirin", devices: "Akıllı Cihazlar | SmartNest", programs: "Akıllı Programlar | SmartNest", 404: "Sayfa Bulunamadı | SmartNest", contact: "İletişim | SmartNest" },
      description: {
        index: "SmartNest ile daha akıllı bir ev yaşamını keşfedin. Akıllı cihazları, ev otomasyonu programlarını ve kurulum hizmetlerini inceleyin.",
        devices: "Daha akıllı bir ev için SmartNest akıllı aydınlatma, iklim kontrolü, güvenlik ve ev aletlerini keşfedin.",
        programs: "SmartNest otomasyon rutinlerini keşfedin. Daha akıllı bir ev için kişiselleştirilmiş sabah, evden ayrılma ve gece rutinleri oluşturun.",
        contact: "SmartNest ile iletişime geçin. Akıllı ev cihazları ve otomasyon hakkında bize mesaj gönderin.",
        404: "Aradığınız sayfa mevcut değil. SmartNest'e dönün ve daha akıllı yaşamı keşfedin."
      }
    },
    notFound: {
  eyebrow: "SAYFA BULUNAMADI",
  title: "Oops! Bu sayfanın bağlantısı yok.",
  text: "Aradığınız sayfa taşınmış veya henüz kullanıma açılmamış olabilir. Sizi yeniden doğru yere yönlendirelim.",
  button: "Ana Sayfaya Dön"
},
    common: { learnMore: "Daha Fazla Bilgi" },
    home: {
      devicesAlt: "Akıllı ev cihazları", programsAlt: "Akıllı ev otomasyon programları", installationAlt: "Profesyonel akıllı ev kurulumu",
      heroTitle: "Evinizi Daha Akıllı Hale Getirin.",
      heroText: "Günlük yaşamı daha konforlu, kolay ve güvenli hale getiren akıllı çözümleri keşfedin.",
      heroButton: "Keşfetmeye Başla", devicesTitle: "Akıllı Cihazlar",
      devicesText: "Günlük yaşamı kolaylaştırmak için tasarlanmış akıllı cihazları keşfedin. Aydınlatma ve iklim kontrolünden güvenlik sistemlerine ve ev aletlerine kadar eviniz için doğru çözümleri bulun.",
      programsTitle: "Akıllı Programlar",
      programsText: "Akıllı otomasyonla cihazlarınızı bir araya getirin. Günlük rutinler oluşturun, yaşam alanınızı kişiselleştirin ve ihtiyaçlarınıza uyum sağlayan bir evin keyfini çıkarın.",
      installationTitle: "Profesyonel Kurulum",
      installationText: "Güvenle başlayın. Kurulum hizmetlerimiz akıllı ev cihazlarınızı kurmanıza ve tüm sistemleri sorunsuzca birbirine bağlamanıza yardımcı olarak akıllı yaşama geçişinizi kolaylaştırır."
    },

contact: {
  title: "İletişime Geçin",
  intro: "SmartNest hakkında bir sorunuz mu var? Bize mesaj gönderin, size en kısa sürede dönüş yapalım.",
  nameLabel: "Adınız",
  namePlaceholder: "Adınızı girin",
  emailLabel: "E-posta Adresi",
  emailPlaceholder: "E-posta adresinizi girin",
  subjectLabel: "Konu",
  subjectPlaceholder: "Mesajınızın konusu nedir?",
  messageLabel: "Mesaj",
  messagePlaceholder: "Mesajınızı buraya yazın...",
  submit: "Mesaj Gönder",
  sending: "Mesajınız gönderiliyor...",
  success: "Mesajınız başarıyla gönderildi!",
  error: "Bir hata oluştu. Lütfen daha sonra tekrar deneyin."
},

    devices: {
      lightingAlt: "Modern bir oturma odasında sıcak ortam aydınlatması.", climateAlt: "Duvara monte edilmiş akıllı termostat.", securityAlt: "Beyaz iç mekân güvenlik kamerası.", appliancesAlt: "Ev aletleri bulunan modern mutfak.",
      heroTitle: "Akıllı Cihazlar. Daha İyi Bir Yaşam.",
      heroText: "Evinizi daha konforlu, kullanışlı ve güvenli hale getirmek için tasarlanmış bağlantılı cihazları keşfedin.", heroButton: "Cihazları İncele",
      lightingTitle: "Akıllı Aydınlatma", lightingText: "Akıllı aydınlatma çözümleriyle ideal atmosferi oluşturun. Günlük yaşamı daha konforlu hale getirmek için parlaklığı ayarlayın, zaman çizelgeleri oluşturun ve ışıklarınızı kolayca kontrol edin.", lightingButton: "Aydınlatmayı Keşfet",
      climateTitle: "İklim Kontrolü", climateText: "Akıllı iklim çözümleriyle gün boyunca evinizin konforunu koruyun. Sıcaklığı ayarlayın, zaman çizelgeleri oluşturun ve enerji kullanımını daha verimli hale getirirken ortamınızı yönetin.", climateButton: "İklim Kontrolünü Keşfet",
      securityTitle: "Akıllı Güvenlik", securityText: "Akıllı güvenlik çözümleriyle evinizi ve sevdiklerinizi koruyun. Çevrenizi izleyin, anlık bildirimler alın ve nerede olursanız olun evinizle bağlantıda kalın.", securityButton: "Güvenliği Keşfet",
      appliancesTitle: "Akıllı Ev Aletleri", appliancesText: "Akıllı ev aletleriyle günlük ev işlerini kolaylaştırın. Cihazlarınızı izleyin, işlevlerini uzaktan yönetin ve günlük rutinlerinize daha fazla kolaylık katın.", appliancesButton: "Ev Aletlerini Keşfet"
    },
    programs: {
      morningAlt: "Sabah ışığı alan aydınlık ve modern oturma odası", awayAlt: "Alacakaranlıkta modern ev dış cephesi", nightAlt: "Sıcak komodin aydınlatmasına sahip rahat yatak odası",
      heroTitle: "Daha Akıllı Rutinler. Daha Kolay Yaşam.",
      heroText: "Akıllı cihazlarınızı birbirine bağlayın ve yaşam tarzınıza uygun kişisel rutinler oluşturun. Günlük işleri otomatikleştirin ve sizin için daha akıllı çalışan bir evin keyfini çıkarın.", heroButton: "Programları Keşfet",
      morningTitle: "Sabah Rutini", morningText: "Kişiselleştirilmiş bir sabah rutiniyle güne zahmetsizce başlayın. Işıklarınızı kademeli olarak aydınlatın, oda sıcaklığını ayarlayın ve evinizi yeni güne hazırlayın.",
      exploreRoutine: "Rutini Keşfet", awayTitle: "Evden Ayrılma Modu", awayText: "Evinizden gönül rahatlığıyla ayrılın. Dışarı çıktığınızda gereksiz ışıkları otomatik olarak kapatın, iklim ayarlarını düzenleyin ve güvenlik cihazlarınızı etkinleştirin.",
      nightTitle: "İyi Geceler", nightText: "Gününüzü rahatlatıcı bir rutinle tamamlayın. Seçili ışıkları kapatın, konforlu bir uyku ortamı oluşturun ve gece güvenlik ayarlarını otomatik olarak etkinleştirin.",
      howTitle: "Nasıl Çalışır?", chooseTitle: "Cihazları Seçin", chooseText: "Akıllı evinizde kullanmak istediğiniz bağlantılı cihazları seçin.",
      setTitle: "Rutininizi Ayarlayın", setText: "Cihazlarınızın yaşam tarzınıza uyum sağlayacak şekilde ne zaman ve nasıl birlikte çalışacağını özelleştirin.",
      enjoyTitle: "Otomasyonun Keyfini Çıkarın", enjoyText: "Siz daha akıllı bir evin keyfini çıkarırken günlük işleri SmartNest'e bırakın."
    }
  }
};

let currentLanguage = localStorage.getItem("smartnest-language") || "en";
if (!translations[currentLanguage]) currentLanguage = "en";

function getTranslation(key) {
  return key.split(".").reduce((value, part) => value && value[part], translations[currentLanguage]);
}

function t(key) {
  return getTranslation(key) || key;
}


function createHeader() {
  const header = document.createElement("header");
  header.className = "site-header";

  const links = [
    ["index.html", "home", "M3 10.5 12 3l9 7.5V21H3V10.5Z M9 21v-7h6v7"],
    ["devices.html", "devices", "M12 2v4 M12 18v4 M4.93 4.93l2.83 2.83 M16.24 16.24l2.83 2.83 M2 12h4 M18 12h4 M4.93 19.07l2.83-2.83 M16.24 7.76l2.83-2.83"],
    ["programs.html", "programs", "M4 5h16 M4 12h16 M4 19h16 M8 3v4 M16 10v4 M8 17v4"],
    ["404.html", "installation", "M14 6 8 12l6 6 M8 12h13 M3 5v14"],
    ["contact.html", "contact", "M3 5h18v14H3z M3 6l9 7 9-7"]
  ];

  const icon = (path) => `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="${path}" />
    </svg>
  `;

  header.innerHTML = `
    <div class="container nav-container">
      <a href="index.html" class="logo">SmartNest</a>

      <nav class="desktop-nav" aria-label="${currentLanguage === "tr" ? "Ana gezinme" : "Main navigation"}">
        ${links.map(([url, key]) => `
          <a href="${url}" class="${url !== "404.html" && currentPage === url.replace(".html", "") ? "active" : ""}">
            ${t(`nav.${key}`)}
          </a>
        `).join("")}
      </nav>

      <select class="language-select desktop-language-select"
        aria-label="${currentLanguage === "tr" ? "Dil seçin" : "Select language"}">
        <option value="en" ${currentLanguage === "en" ? "selected" : ""}>EN</option>
        <option value="tr" ${currentLanguage === "tr" ? "selected" : ""}>TR</option>
      </select>

      <button class="menu-toggle"
        aria-label="${currentLanguage === "tr" ? "Menüyü aç" : "Open navigation menu"}"
        aria-expanded="false"
        aria-controls="mobile-nav">☰</button>
    </div>

    <nav class="mobile-nav" id="mobile-nav"
      aria-label="${currentLanguage === "tr" ? "Mobil gezinme" : "Mobile navigation"}"
      hidden>

      ${links.map(([url, key, path]) => `
        <a href="${url}"
          class="mobile-nav-link ${url !== "404.html" && currentPage === url.replace(".html", "") ? "active" : ""}">
          <span class="mobile-nav-icon">${icon(path)}</span>
          <span>${t(`nav.${key}`)}</span>
          <span class="mobile-nav-arrow" aria-hidden="true">→</span>
        </a>
      `).join("")}

      <div class="mobile-language-row">
        <span class="mobile-nav-icon">
          ${icon("M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z M2 12h20 M12 2a15 15 0 0 1 0 20 M12 2a15 15 0 0 0 0 20")}
        </span>
        <label for="mobile-language-select">
          ${currentLanguage === "tr" ? "Dil" : "Language"}
        </label>
        <select id="mobile-language-select" class="language-select mobile-language-select"
          aria-label="${currentLanguage === "tr" ? "Dil seçin" : "Select language"}">
          <option value="en" ${currentLanguage === "en" ? "selected" : ""}>EN</option>
          <option value="tr" ${currentLanguage === "tr" ? "selected" : ""}>TR</option>
        </select>
      </div>
    </nav>
  `;

  return header;
}



function createFooter() {
  const footer = document.createElement("footer");
  footer.className = "site-footer";

  footer.innerHTML = `
    <div class="container footer-content">

      <div class="footer-brand">
        <h2>SmartNest</h2>
        <p>${t("footer.tagline")}</p>
      </div>

      <div class="footer-links">
        <h3>${t("footer.quickLinks")}</h3>
        <a href="index.html">${t("nav.home")}</a>
        <a href="devices.html">${t("nav.devices")}</a>
        <a href="programs.html">${t("nav.programs")}</a>
        <a href="404.html">${t("nav.installation")}</a>
      </div>

      <div class="footer-links">
        <h3>${t("footer.support")}</h3>
        <a href="contact.html">${t("footer.helpCenter")}</a>
        <a href="contact.html">${t("footer.faqs")}</a>
        <a href="contact.html">${t("nav.contact")}</a>
      </div>

    </div>

    <div class="container footer-bottom">
      <p>© ${new Date().getFullYear()} SmartNest. ${t("footer.rights")}</p>
    </div>
  `;

  return footer;
}


function applyTranslations() {
  const page = document.documentElement.dataset.page || currentPage || "index";
  document.documentElement.lang = currentLanguage === "tr" ? "tr" : "en";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translated = t(element.dataset.i18n);
    if (typeof translated === "string") element.textContent = translated;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const translated = t(element.dataset.i18nAlt);
    if (translated) element.alt = translated;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
  const translated = t(element.dataset.i18nPlaceholder);
  if (translated) element.placeholder = translated;
});

  const title = getTranslation(`meta.title.${page}`);
  if (title) document.title = title;
  const description = getTranslation(`meta.description.${page}`);
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (description && descriptionMeta) descriptionMeta.content = description;
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (title && ogTitle) ogTitle.content = title;
  if (description && ogDescription) ogDescription.content = description;
}


function setupLanguageSelector() {
  const selectors = document.querySelectorAll(".language-select");

  selectors.forEach((selector) => {
    selector.value = currentLanguage;

    selector.addEventListener("change", (event) => {
      currentLanguage = event.target.value;
      localStorage.setItem("smartnest-language", currentLanguage);
      window.location.reload();
    });
  });
}


function setupMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".mobile-nav");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen
      ? (currentLanguage === "tr" ? "Menüyü aç" : "Open navigation menu")
      : (currentLanguage === "tr" ? "Menüyü kapat" : "Close navigation menu"));
    menu.hidden = isOpen;
    toggle.textContent = isOpen ? "☰" : "✕";
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", currentLanguage === "tr" ? "Menüyü aç" : "Open navigation menu");
      toggle.textContent = "☰";
      toggle.focus();
    }
  });
}

function setupContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  const status = document.querySelector("#form-status");
  const submitButton = form.querySelector('button[type="submit"]');

  // Replace this with your EmailJS Public Key.
  emailjs.init({
    publicKey: "HgaN4oyW2wDFSNvMK"
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    submitButton.disabled = true;
    status.textContent = t("contact.sending");
    status.className = "form-status";

    try {
      await emailjs.sendForm(
        "service_hc99ies",
        "template_vfgmx83",
        form
      );

      status.textContent = t("contact.success");
      status.classList.add("success");
      form.reset();

    } catch (error) {
      console.error("EmailJS error:", error);
      status.textContent = t("contact.error");
      status.classList.add("error");

    } finally {
      submitButton.disabled = false;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector("main");
  document.body.insertBefore(createHeader(), document.body.firstChild);
  if (main) main.insertAdjacentElement("afterend", createFooter());
  applyTranslations();
  setupLanguageSelector();
  setupMobileMenu();
  setupContactForm();
});
