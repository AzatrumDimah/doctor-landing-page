/* ============================================================
   PREMIUM DOCTOR PORTAL CONFIG — Kubri / Dr. Munira Vajihi
   Edit the fields below to update your medical practice site.
   ============================================================ */

window.SITE_CONFIG = {

  _meta: {
    templateId:    "kubri-medical-1",
    templateName:  "Kubri Wellness Portal",
    category:      "Medical & Wellness",
    idealFor:      "Private clinics, specialist doctors, medical practitioners, and wellness centers",
    description:   "A luxury, premium portal for medical practices.",
  },

  /* ---------- Images ---------- */
  images: {
    heroCarousel: [
      { src: "images/dr-munira.png", alt: "Dr. Munira Vajihi" },
      { src: "images/food-medicine.png", alt: "Food as Medicine" },
      { src: "images/csr-hero.png", alt: "Breast Cancer Seminar" }
    ],
    doctorPortrait: "images/dr-munira.png",
    clinicPhoto: "images/kubri-logo.png"
  },

  /* ---------- Brand ---------- */
  brand: {
    name:             "Kubri",
    specialty:        "A Bridge Between Medical Knowledge, Functional Nutrition & Lifestyle Medicine",
    legalName:        "Kubri Wellness",
    foundedYear:      2024,
    location:         "Online Consultations Available Globally",
    phone:            "+1 (214) 463-0852",
    whatsapp:         "12144630852", /* digits only — used for wa.me links */
    email:            "hello@kubriwellness.com",
    shortDescription: "Founded by Dr. Munira Vajihi to help individuals achieve lasting wellness through evidence-based lifestyle medicine.",
  },

  /* ---------- Links ---------- */
  links: {
    instagram: "https://www.instagram.com/munirazahera07?igsh=MXIya3BpYWkyOXdwcA==",
    linkedin:  "",
  },

  /* ---------- Home Page ---------- */
  home: {
    heroEyebrow:        "Online Clinic · Care · Connect · Heal",
    heroHeadlineLight:  "A Bridge between",
    heroHeadlineBold:   "Medicine and Nutrition\nto heal",
    heroLede:           "",
    heroCta:            "Book Online Consultation",

    ticker: [
      "Functional Nutrition", "Culinary Medicine", "Alternative Medicine",
      "Women's Health", "Cancer Awareness", "Preventative Care",
      "Food as Medicine", "Chronic Illness Remission"
    ],

    featuredProjectsEyebrow:  "Our Core Services",
    featuredProjectsHeading:  "Evidence-Based Wellness",
    featuredProjectIds:       ["chronic-illness", "womens-health", "cancer-awareness", "food-medicine"],

    servicesHeading: "Areas of Expertise",
    services: [
      { icon: "🩺", title: "Functional Nutrition", desc: "Integrate medical knowledge with functional nutrition to promote long-term health and vitality." },
      { icon: "🌱", title: "Lifestyle Medicine", desc: "Sustainable lifestyle practices to prevent and manage chronic diseases effectively." },
      { icon: "👩‍⚕️", title: "Women's Health", desc: "Clinical framework for whole women's care, addressing hormonal concerns, fatigue, and gut health." },
      { icon: "🧠", title: "Healthy Aging", desc: "Strategies for longevity and vitality through preventative healthcare and metabolic health." },
      { icon: "🛡️", title: "Autoimmune & Gut Health", desc: "Identifying root causes of inflammation and digestive issues for holistic remission." },
      { icon: "📱", title: "Telemedicine", desc: "Innovative digital health initiatives improving healthcare access across communities." }
    ],

    testimonials: [
      { name: "Aisha M.", rating: 5, text: "Dr. Munira's approach to food as medicine completely transformed my chronic fatigue. Her evidence-based care is unparalleled.", date: "July 2026" },
      { name: "Fatima K.", rating: 5, text: "The most empathetic and knowledgeable physician. She took the time to understand my hormonal issues and crafted a personalized plan.", date: "June 2026" },
      { name: "Sarah Z.", rating: 5, text: "Attending her breast cancer awareness seminar was eye-opening. Dr. Vajihi is a true community advocate and brilliant doctor.", date: "May 2026" }
    ],

    statsHeading: "A History of Trust & Excellence",
    stats: [
      { value: "20+", label: "Years of Experience" },
      { value: "100%", label: "Online Convenience" },
      { value: "Evidence", label: "Based Practice" },
      { value: "Root-Cause", label: "Focused Care" }
    ],

    aboutTeaser: {
      eyebrow:   "Meet The Founder",
      heading:   "Care that addresses\nthe root cause.",
      paragraph: "Dr. Munira Vajihi is a physician, healthcare executive, American Board-Certified Alternative Medicine Consultant, Culinary Medicine Specialist, and functional nutrition practitioner dedicated to helping individuals achieve lasting wellness.",
      ctaLabel:  "Read Her Biography",
      ctaHref:   "about.html",
    }
  },

  /* ---------- About Page ---------- */
  about: {
    eyebrow:      "About Dr. Munira Vajihi",
    headline:     "Bridging Clinical Science\n& Alternative Wellness.",
    lede:         "Empowering individuals to prevent and manage chronic disease through functional nutrition, culinary medicine, and personalized care.",
    bioParagraph1: "Dr. Munira Vajihi is a physician, healthcare executive, American Board-Certified Alternative Medicine Consultant, Culinary Medicine Specialist, and functional nutrition practitioner dedicated to helping individuals achieve lasting wellness through evidence-based lifestyle medicine. With more than two decades of experience across emergency medicine, women’s health, healthcare administration, telemedicine, and integrative health, she brings a unique perspective that bridges conventional medicine with nutrition and lifestyle interventions.",
    bioParagraph2: "Dr. Vajihi earned her MBBS and Fellowship in Obstetrics and Gynecology, and later completed a Master’s degree in Health Administration and Gerontology from the University of Phoenix. Throughout her career, she has served in diverse clinical and leadership roles across Saudi Arabia, India, and the United States, leading innovative telemedicine initiatives.",
    
    valuesHeading: "Our Practice Philosophy",
    values: [
      { title: "Root-Cause Focus",  desc: "Identify and address the underlying causes of chronic disease, rather than just treating symptoms." },
      { title: "Integrated Care",  desc: "Bridge conventional allopathic medicine with functional nutrition and alternative modalities." },
      { title: "Preventive Education", desc: "Empower patients and communities with the knowledge to maintain long-term vitality." }
    ],

    teamHeading: "Founder & Practitioner",
    team: [
      { name: "Dr. Munira Vajihi", role: "MBBS, Fellowship in ObGyn, MHA", bio: "Founder of Kubri. American Board-Certified Alternative Medicine Consultant, Culinary Medicine Specialist, and functional nutrition practitioner dedicated to lasting wellness." }
    ],

    affiliations: [
      { name: "MBBS & Fellowship in ObGyn", logoText: "MD" },
      { name: "MHA & Gerontology, University of Phoenix", logoText: "MHA" },
      { name: "American Board-Certified Alternative Medicine Consultant", logoText: "ABC" },
      { name: "Culinary Medicine Specialist", logoText: "CMS" },
      { name: "National Society of Leadership and Success", logoText: "NSLS" }
    ]
  },

  /* ---------- Services/Treatments Page ---------- */
  projects: {
    eyebrow:     "Our Programs",
    heading:     "Personalized Care Services",
    lede:        "Select a wellness pathway designed for your clinical history, metabolic profile, and longevity targets.",
    categories:  ["All", "Consultations", "Awareness", "Nutrition"],
    items: [
      {
        id: "chronic-illness",
        category: "Consultations",
        year: "Root Cause Focus",
        title: "Chronic Illness Management",
        location: "Online Consultation",
        desc: "Evidence-based consultations to truly address the root causes of chronic diseases. As an American Board-Certified Alternative Medicine Consultant and an Allopathic Physician, I am able to make a meaningful, lasting difference in patients lives.",
        image: "images/chronic-illness.png"
      },
      {
        id: "womens-health",
        category: "Consultations",
        year: "Comprehensive Care",
        title: "Women's Health",
        location: "Online Consultation",
        desc: "Clinical framework to deliver whole women’s care in the real world - addressing pain relief, hormonal concerns, fatigue, brain fog, and gut health.",
        image: "images/women_health.png"
      },
      {
        id: "cancer-awareness",
        category: "Awareness",
        year: "Community Education",
        title: "Cancer Awareness",
        location: "Workshops & Online",
        desc: "Encouraging regular screenings, healthy habits, vaccinations, and preventative healthcare concerns & support with guidance services.",
        image: "images/cancer-awareness.png"
      },
      {
        id: "food-medicine",
        category: "Nutrition",
        year: "Culinary Medicine",
        title: "Food as Medicine",
        location: "Online Consultation",
        desc: "Strategies to integrate food as medicine principles in everyday living by assisting in chronic disease remission, reducing cost and medication reliance. Download our white paper below.",
        image: "images/food-medicine.png",
        file: "Kubri_Functional_Culinary_Medicine_White_Paper.pdf",
        fileLabel: "Download White Paper (PDF)"
      }
    ]
  },

  /* ---------- Contact Page ---------- */
  contact: {
    eyebrow:     "Scheduling & Inquiries",
    headline:    "Let's Begin Your\nHealth Journey.",
    lede:        "Schedule a comprehensive online consultation. We look forward to partnering in your wellness from the comfort of your home.",
    enquiryNote: "Kubri operates exclusively online to provide accessible telemedicine and digital health consultations globally.",
    offices: [],
    hours: [
      { day: "Monday – Friday", time: "Available by Appointment" },
      { day: "Saturday",        time: "Available by Appointment" },
      { day: "Sunday",          time: "Closed" }
    ]
  },

  /* ---------- Gallery Page (Facility Tour) ---------- */
  galleryNavLabel: "CSR Gallery",
  gallery: [
    { src: "images/gallery/csr-1.jpg", caption: "Breast Cancer Screening Initiatives" },
    { src: "images/gallery/csr-2.jpg", caption: "Community Education Outreach" },
    { src: "images/gallery/csr-3.jpg", caption: "Promoting Early Detection" },
    { src: "images/gallery/csr-4.jpg", caption: "Educational Seminars and Workshops" },
    { src: "images/gallery/csr-5.jpg", caption: "Preventative Health Guidance" },
    { src: "images/gallery/csr-6.jpg", caption: "Empowering Multicultural Communities" },
    { src: "images/gallery/csr-video.mp4", caption: "Breast Cancer Seminar Video", isVideo: true }
  ]

};

// ---------- helpers ----------
window.SITE = (function () {
  const cfg = window.SITE_CONFIG;
  const links = cfg.links || {};

  function resolveHref(href) {
    if (!href) return "";
    if (typeof href === "string" && href.startsWith("{") && href.endsWith("}")) {
      return links[href.slice(1, -1)] || "";
    }
    return href;
  }

  function el(tag, attrs, children) {
    attrs = attrs || {}; children = children || [];
    const e = document.createElement(tag);
    for (const k in attrs) {
      if (k === "class") e.className = attrs[k];
      else if (k === "html")  e.innerHTML    = attrs[k];
      else if (k === "text")  e.textContent  = attrs[k];
      else if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    }
    (Array.isArray(children) ? children : [children]).forEach(function (c) {
      if (c == null || c === false) return;
      e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return e;
  }

  function mount(id, render) {
    const node = document.getElementById(id);
    if (!node) return;
    const out = render();
    if (out == null) { node.remove(); return; }
    if (typeof out === "string") node.innerHTML = out;
    else { node.innerHTML = ""; node.appendChild(out); }
  }

  function hide(id) {
    const node = document.getElementById(id);
    if (node) node.remove();
  }

  function nl2br(s) { return (s || "").replace(/\n/g, "<br>"); }

  function img(file, alt) {
    if (file && file.trim())
      return '<img src="' + file.trim() + '" alt="' + (alt || "") + '" style="width:100%;height:100%;object-fit:cover;display:block;">';
    return '<div class="img-placeholder"><span>' + (alt || "Photo") + "</span></div>";
  }

  function isNonEmpty(v) {
    if (v == null) return false;
    if (typeof v === "string") return v.trim().length > 0;
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === "object") return Object.keys(v).length > 0;
    return true;
  }

  return { cfg, resolveHref, el, mount, hide, nl2br, img, isNonEmpty };
})();
