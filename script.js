/**
 * Trusted Cares Hospital Management System
 * Universal Interactive Engine, Department Routing & About Us Dynamics
 */

// DOCTORS_DATA is loaded globally from doctorsData.js (plain script tag before this file).
// Fallback: empty array if the file hasn't loaded yet (should not happen in normal flow).
var DOCTORS_DATA = window.DOCTORS_DATA || [];

document.addEventListener('DOMContentLoaded', () => {
  initGlassHoverEffects();
  initMetricCounterAnimations();
  initSplitHeaderScroll();
  initActionHandlers();
  initAboutUsPageInteractions();
  initAppointmentFormListener();

  // Expose modal handlers globally for inline HTML attributes (onclick)
  window.openDeptModal = openDeptModal;
  window.closeDeptModal = closeDeptModal;
  window.initiateDoctorBooking = initiateDoctorBooking;
  window.closeAppointmentModal = closeAppointmentModal;
});

/* ==========================================================================
   1. SPECULAR REFLECTION & DYNAMIC 3D TILT ON GLASS PANELS
   ========================================================================== */
function initGlassHoverEffects() {
  const glassCards = document.querySelectorAll(
    '.glass-panel, .mini-widget, .metric-widget, .dept-card, .glass-pill-capsule'
  );

  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

  // Light (white) pages need a light spotlight, not the translucent dark-glass one
  const isLightPage = document.body.classList.contains('departments-light');

  glassCards.forEach((card) => {
    // Header pills on the light page keep their solid look
    // ...and modals/forms stay still so patients can fill them in comfortably
    if (isLightPage && (card.classList.contains('glass-pill-capsule') || card.classList.contains('modal-card'))) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -2.5;
      const rotateY = ((x - centerX) / centerX) * 2.5;

      const tilt = isLightPage ? 0.4 : 1; // gentler tilt on the clinical light theme
      card.style.transform = `perspective(1000px) rotateX(${rotateX * tilt}deg) rotateY(${rotateY * tilt}deg) translateY(-2px)`;
      card.style.background = isLightPage
        ? `radial-gradient(circle at ${x}px ${y}px, #f0fdfa 0%, #ffffff 65%)`
        : `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.16) 0%, rgba(227, 229, 231, 0.07) 80%)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      card.style.background = '';
      card.style.transition = 'transform 0.4s ease, background 0.4s ease';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'none';
    });
  });
}

/* ==========================================================================
   2. LIVE METRICS ANIMATION & SIMULATION
   ========================================================================== */
function initMetricCounterAnimations() {
  const counterElements = [
    { selector: '.metric-number', target: 12, suffix: ' <span class="metric-unit">mins</span>' },
    { selector: '.mini-widget:nth-child(1) .mini-stat', target: 13, suffix: ' <span class="sub-unit">Specialized</span>' },
    { selector: '.mini-widget:nth-child(2) .mini-stat', target: DOCTORS_DATA.length || 29, suffix: ' <span class="sub-unit">Active</span>' }
  ];

  counterElements.forEach(({ selector, target, suffix }) => {
    const el = document.querySelector(selector);
    if (!el) return;

    let current = 0;
    const stepTime = Math.max(10, Math.floor(1200 / target));

    const timer = setInterval(() => {
      current++;
      el.innerHTML = `${current}${suffix}`;
      if (current >= target) {
        clearInterval(timer);
      }
    }, stepTime);
  });

  // Emergency flow variation every 45s
  setInterval(() => {
    const waitTimeElement = document.querySelector('.metric-number');
    if (!waitTimeElement) return;
    const randomWait = Math.floor(Math.random() * (15 - 10 + 1)) + 10;
    waitTimeElement.innerHTML = `${randomWait} <span class="metric-unit">mins</span>`;
  }, 45000);
}

/* ==========================================================================
   3. DETACHED SPLIT HEADER SCROLL RESPONSIVENESS
   ========================================================================== */
function initSplitHeaderScroll() {
  const capsules = document.querySelectorAll('.glass-pill-capsule');
  if (!capsules.length) return;

  const isAboutPage = document.body.classList.contains('about-page');
  const isLightPage = document.body.classList.contains('departments-light');

  window.addEventListener('scroll', () => {
    if (isLightPage) {
      // White pills; just deepen the shadow once the page scrolls
      capsules.forEach((capsule) => {
        capsule.style.boxShadow = window.scrollY > 10
          ? '0 10px 28px rgba(15, 23, 42, 0.12)'
          : '';
      });
      return;
    }

    if (isAboutPage) {
      capsules.forEach((capsule) => {
        capsule.style.background = window.scrollY > 20 ? 'rgba(15, 23, 42, 0.95)' : '#121316';
        capsule.style.boxShadow = window.scrollY > 20 
          ? '0 12px 32px rgba(0, 0, 0, 0.25)' 
          : '0 8px 20px rgba(0, 0, 0, 0.15)';
      });
      return;
    }

    if (window.scrollY > 10) {
      capsules.forEach((capsule) => {
        capsule.style.background = 'rgba(18, 22, 28, 0.88)';
        capsule.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.6)';
        capsule.style.borderColor = 'rgba(255, 255, 255, 0.3)';
      });
    } else {
      capsules.forEach((capsule) => {
        capsule.style.background = 'rgba(227, 229, 231, 0.08)';
        capsule.style.boxShadow = '';
        capsule.style.borderColor = 'rgba(255, 255, 255, 0.22)';
      });
    }
  });

  window.dispatchEvent(new Event('scroll'));
}

/* ==========================================================================
   4. NAVIGATION & HOMEPAGE BUTTON ACTIONS
   ========================================================================== */
function initActionHandlers() {
  const bookBtn = document.querySelector('.btn-primary-action');
  if (bookBtn && !document.getElementById('appointmentForm')) {
    bookBtn.addEventListener('click', () => {
      window.location.href = 'Departments.html';
    });
  }

  const deptBtn = document.querySelector('.btn-secondary-action');
  if (deptBtn && !document.getElementById('appointmentForm')) {
    deptBtn.addEventListener('click', () => {
      window.location.href = 'Departments.html';
    });
  }
}

/* ==========================================================================
   5. ABOUT US PAGE DYNAMICS
   ========================================================================== */
function initAboutUsPageInteractions() {
  const headerOffset = 90;
  const internalAnchorLinks = document.querySelectorAll('a[href^="#"]');

  internalAnchorLinks.forEach((link) => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  const tornCards = document.querySelectorAll('.torn-paper-wrapper');
  if (!('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
    tornCards.forEach((wrapper) => {
      const card = wrapper.querySelector('.torn-paper-card');
      const img = wrapper.querySelector('.torn-image');

      wrapper.addEventListener('mousemove', (e) => {
        const rect = wrapper.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        const tiltX = (y / rect.height) * -6;
        const tiltY = (x / rect.width) * 6;

        if (card) {
          card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
        }
        if (img) {
          img.style.transform = `scale(1.08) translate3d(${x * 0.04}px, ${y * 0.04}px, 0)`;
        }
      });

      wrapper.addEventListener('mouseleave', () => {
        if (card) {
          card.style.transform = '';
          card.style.transition = 'transform 0.5s ease';
        }
        if (img) {
          img.style.transform = '';
          img.style.transition = 'transform 0.5s ease';
        }
      });

      wrapper.addEventListener('mouseenter', () => {
        if (card) card.style.transition = 'none';
        if (img) img.style.transition = 'none';
      });
    });
  }

  const quickNavLinks = document.querySelectorAll('.quick-nav-links a');
  const observedSections = document.querySelectorAll(
    '#facilities-overview, #facilities, #services, #care-philosophy, #contact'
  );

  if ('IntersectionObserver' in window && quickNavLinks.length && observedSections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            quickNavLinks.forEach((a) => {
              if (a.getAttribute('href') === `#${id}`) {
                a.style.backgroundColor = 'var(--primary-teal)';
                a.style.color = '#ffffff';
              } else {
                a.style.backgroundColor = '';
                a.style.color = '';
              }
            });
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    observedSections.forEach((section) => observer.observe(section));
  }
}

/* ==========================================================================
   6. DEPARTMENTS & RESIDENT DATA
   ========================================================================== */
const departmentsData = {
  "emergency": {
    name: "Accident & Emergency (A&E)",
    desc: "24-hour critical care center equipped with dedicated resuscitation bays, cardiac monitoring, and direct trauma theater pathways.",
    subUnits: ["Trauma Resuscitation", "Acute Medical Triage", "Poison & Overdose Control", "Disaster Rapid Response"]
  },
  "cardiology": {
    name: "Cardiology Center",
    desc: "Advanced cardiac care, coronary catheterization interventions, arrhythmia ablation, and heart failure maintenance.",
    subUnits: ["Interventional Suite", "Echocardiography Lab", "Electrophysiology Unit", "Cardiac Rehabilitation"]
  },
  "internal-medicine": {
    name: "Internal Medicine",
    desc: "Specialized physician care covering complex non-surgical adult conditions across respiratory, metabolic, and systemic medicine.",
    subUnits: ["Cardiology", "Nephrology & Dialysis", "Respiratory Clinics", "Preventative Medicine"]
  },
  "general-surgery": {
    name: "General Surgery",
    desc: "Providing scheduled minimally invasive procedures, emergency laparoscopic surgery, and complex specialty reconstructions.",
    subUnits: ["Laparoscopic Suite", "Colorectal Surgery", "Urology & Lithotripsy", "Trauma Theater"]
  },
  "paediatrics": {
    name: "Paediatrics & Child Health",
    desc: "Complete child healthcare covering routine infant immunizations, neonatal intensive therapy, and pediatric emergencies.",
    subUnits: ["Neonatal ICU (NICU)", "Paediatric Critical Care", "Child Neurodevelopment", "Child Nutrition"]
  },
  "obgyn": {
    name: "Obstetrics & Gynaecology",
    desc: "Compassionate maternal care, comprehensive antenatal tracking, low-stress birthing suites, and specialized reproductive medicine.",
    subUnits: ["Antenatal & Postnatal Clinics", "High-Risk Birthing Suites", "Reproductive Endocrinology (PCOS/IVF)", "Gynaecological Surgery"]
  },
  "orthopaedics": {
    name: "Orthopaedics & Musculoskeletal Care",
    desc: "Complete surgical joint restoration, fracture recovery trauma, spine disorders, and sports injury rehabilitation.",
    subUnits: ["Joint Replacement (Arthroplasty)", "Spine Center", "Sports Medicine & Rehabilitation", "Trauma & Fracture Unit"]
  },
  "dermatology": {
    name: "Dermatology & Skin Center",
    desc: "Comprehensive therapeutic and aesthetic skin clinics treating chronic eczema, pigmentary conditions, and skin allergies.",
    subUnits: ["Clinical Dermatology", "Dermatosurgery", "Allergy Patch Testing", "Aesthetic Laser Therapy"]
  },
  "ophthalmology": {
    name: "Ophthalmology (Eye Clinic)",
    desc: "Precision eye examinations, microsurgical cataract extractions, laser therapies, and full optometrist vision diagnostics.",
    subUnits: ["Phacoemulsification Cataract Center", "Medical Retina Suite", "Glaucoma Screening", "Refractive Diagnostics"]
  },
  "ent": {
    name: "Ear, Nose & Throat (ENT)",
    desc: "Diagnosis and surgical resolution of hearing disorders, chronic sinus pathologies, vocal cord conditions, and head & neck trauma.",
    subUnits: ["Audiology & Hearing Lab", "Sinus & Endoscopic Surgery", "Vestibular Balance Lab", "Pediatric ENT"]
  },
  "neurology": {
    name: "Neurology & Brain Health",
    desc: "Specialized diagnostics and rehabilitation for acute stroke, neuromuscular disorders, seizure prevention, and sleep neurology.",
    subUnits: ["Stroke Recovery Unit", "Clinical Neurophysiology (EEG/EMG)", "Epilepsy Clinic", "Headache & Migraine Center"]
  },
  "psychiatry": {
    name: "Psychiatry & Mental Health",
    desc: "Compassionate, confidential care addressing anxiety, depression, mood disorders, substance rehabilitation, and psychological trauma.",
    subUnits: ["Adult Community Psychiatry", "Addiction & Detoxification", "Neuropsychiatry", "Cognitive Behavioral Therapy"]
  },
  "radiology": {
    name: "Radiology & Diagnostic Imaging",
    desc: "24/7 high-resolution digital imaging ensuring fast and precise clinical diagnostics for both emergency and scheduled cases.",
    subUnits: ["Multi-Slice CT Imaging", "Multiparametric MRI", "Women's Mammography & Ultrasound", "Emergency Trauma Radiography"]
  },
  "dental": {
    name: "Dental & Oral Health",
    desc: "Advanced oral maxillofacial surgery, aesthetic root restoration, orthodontics braces, and preventative periodontic oral hygiene.",
    subUnits: ["Cosmetic Dentistry", "Maxillofacial Surgery", "Orthodontics & Braces", "Paediatric Dental Care"]
  },
  "laboratory": {
    name: "Laboratory & Pathology",
    desc: "ISO-certified hematology, clinical biochemistry, automated microbiology culture, histology, and blood transfusion banking.",
    subUnits: ["Molecular PCR", "Blood Bank & Crossmatch", "Microbiology", "Histopathology"]
  },
  "oncology": {
    name: "Oncology & Infusion Centre",
    desc: "Tumour board conferences, outpatient chemotherapy infusion, targeted immunotherapy, and holistic palliative supportive care.",
    subUnits: ["Medical Oncology", "Infusion Suites", "Palliative Support", "Tumour Board MDT"]
  },
  "family-medicine": {
    name: "Family Medicine & Primary Care",
    desc: "First-line health evaluation, chronic illness maintenance (hypertension, diabetes), preventative screenings, and whole-family healthcare.",
    subUnits: ["Routine Medical Exams", "Chronic Disease Clinic", "Elderly Care", "Occupational & Travel Health"]
  }
};

/**
 * Maps department keys from DOCTORS_DATA to departmentsData keys
 */
function getDoctorsForDepartment(deptKey) {
  const departmentIdMap = {
    'emergency': ['emergency-medicine'],
    'cardiology': ['cardiology'],
    'internal-medicine': ['general-medicine'],
    'general-surgery': ['surgery'],
    'paediatrics': ['paediatrics'],
    'obgyn': ['obstetrics-gynaecology'],
    'orthopaedics': ['orthopaedics'],
    'dermatology': ['dermatology'],
    'ophthalmology': ['ophthalmology'],
    'ent': ['ent'],
    'neurology': ['neurology'],
    'psychiatry': ['psychiatry'],
    'radiology': ['radiology'],
    'dental': ['dental'],
    'laboratory': ['laboratory'],
    'oncology': ['oncology'],
    'family-medicine': ['family-medicine']
  };

  const matchingIds = departmentIdMap[deptKey] || [deptKey];
  return DOCTORS_DATA.filter((doc) => matchingIds.includes(doc.departmentId) && doc.isActive);
}

/* ==========================================================================
   7. DEPARTMENT ROSTER MODAL CONTROLLERS
   ========================================================================== */
function openDeptModal(deptId) {
  const data = departmentsData[deptId];
  if (!data) return;

  const modalName = document.getElementById('modalDeptName');
  const modalDesc = document.getElementById('modalDeptDesc');
  const subUnitsContainer = document.getElementById('modalSubUnitsList');
  const docContainer = document.getElementById('modalDoctorsList');
  const modal = document.getElementById('deptRosterModal');

  if (!modal || !modalName || !modalDesc || !subUnitsContainer || !docContainer) return;

  modalName.textContent = data.name;
  modalDesc.textContent = data.desc;

  // Render Sub-Units
  subUnitsContainer.innerHTML = '';
  data.subUnits.forEach((unit) => {
    const span = document.createElement('span');
    span.className = 'sub-unit-tag';
    span.textContent = unit;
    subUnitsContainer.appendChild(span);
  });

  // Render Doctors from DOCTORS_DATA
  const docs = getDoctorsForDepartment(deptId);
  docContainer.innerHTML = '';

  if (docs.length === 0) {
    docContainer.innerHTML = '<p class="no-docs-message">No resident consultants currently listed for this unit.</p>';
  } else {
    docs.forEach((doc) => {
      const card = document.createElement('div');
      card.className = 'doctor-item-card';

      // Fallback initial if image fails or is missing
      const avatarContent = doc.image
        ? `<img src="${doc.image}" alt="${doc.name}" class="doc-avatar-img" onerror="this.onerror=null;this.parentElement.innerHTML='${doc.name.replace('Dr. ', '').charAt(0)}';" />`
        : `<div class="doc-avatar">${doc.name.replace('Dr. ', '').charAt(0)}</div>`;

      card.innerHTML = `
        <div class="doc-info-wrapper">
          <div class="doc-info-top">
            <div class="doc-avatar-container">${avatarContent}</div>
            <div>
              <div class="doc-name">${doc.name}</div>
              <div class="doc-title">${doc.title}</div>
              <div class="doc-specialty">
                ${doc.specialty} &bull; ${doc.yearsExperience} yrs exp
              </div>
            </div>
          </div>
          <div class="doc-bio">
            ${doc.shortBio}
          </div>
          <div class="doc-meta">
            <span><strong>Languages:</strong> ${doc.languages.join(', ')}</span>
          </div>
        </div>
        <button class="btn-book-doctor" onclick="initiateDoctorBooking('${data.name.replace(/'/g, "\\'")}', '${doc.name.replace(/'/g, "\\'")}')">
          Book with Doctor &rarr;
        </button>
      `;
      docContainer.appendChild(card);
    });
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeDeptModal() {
  const modal = document.getElementById('deptRosterModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}


/* ==========================================================================
   8. CONTEXT-LOCKED APPOINTMENT MODAL & ROUTING
   ========================================================================== */
const SUPABASE_URL = 'https://xxpptevsvyfjtkfymxbl.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_GABBMLACnWuBwnCYl3NFOA_wkL3kwCM';
const LAB_REPORTS_BUCKET = 'patient-lab-reports';

const UPLOAD_LIMITS = {
  maxFiles: 5,
  maxBytes: 10 * 1024 * 1024, // 10 MB
  types: ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'],
  extensions: ['pdf', 'jpg', 'jpeg', 'png', 'webp']
};

// Booking form state
const bookingState = {
  selectedSymptoms: new Map(), // code -> symptom object
  activeCategory: 'all',
  searchQuery: '',
  labFiles: [],
  notifyTouched: false,
  submitting: false
};

function initiateDoctorBooking(deptName, doctorName) {
  closeDeptModal();

  const lockDept = document.getElementById('lockDeptName');
  const lockDoc = document.getElementById('lockDoctorName');
  const hiddenDept = document.getElementById('hiddenDeptInput');
  const hiddenDoc = document.getElementById('hiddenDoctorInput');
  const dateInput = document.getElementById('consultDate');
  const apptModal = document.getElementById('appointmentModal');

  if (!apptModal) return;

  if (lockDept) lockDept.textContent = deptName;
  if (lockDoc) lockDoc.textContent = doctorName;
  if (hiddenDept) hiddenDept.value = deptName;
  if (hiddenDoc) hiddenDoc.value = doctorName;

  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    if (!dateInput.value || dateInput.value < today) dateInput.value = today;
  }

  showFormError('');
  apptModal.classList.add('active');
  apptModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeAppointmentModal() {
  const apptModal = document.getElementById('appointmentModal');
  if (apptModal) {
    apptModal.classList.remove('active');
    apptModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

function initAppointmentFormListener() {
  const form = document.getElementById('appointmentForm');
  if (!form) return;

  // Single listener only (the old inline onsubmit made every booking submit twice)
  form.addEventListener('submit', handleAppointmentSubmit);

  initSymptomPicker();
  initLabReportUpload();
  initContactPreference();
}

/* ==========================================================================
   9. ICD-10 SYMPTOM PICKER
   ========================================================================== */
function initSymptomPicker() {
  const tabs = document.getElementById('symptomCategoryTabs');
  const grid = document.getElementById('symptomChipGrid');
  const search = document.getElementById('symptomSearch');
  const clearBtn = document.getElementById('clearSymptomsBtn');
  if (!tabs || !grid) return;

  const categories = [{ id: 'all', name: 'All' }].concat(window.SYMPTOM_CATEGORIES || []);

  tabs.innerHTML = '';
  categories.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'symptom-tab' + (cat.id === 'all' ? ' active' : '');
    btn.dataset.category = cat.id;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', cat.id === 'all' ? 'true' : 'false');
    btn.innerHTML = `<span class="tab-name"></span><span class="tab-count" hidden></span>`;
    btn.querySelector('.tab-name').textContent = cat.name;
    btn.addEventListener('click', () => {
      bookingState.activeCategory = cat.id;
      if (search) search.value = '';
      bookingState.searchQuery = '';
      tabs.querySelectorAll('.symptom-tab').forEach((t) => {
        const on = t.dataset.category === cat.id;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      renderSymptomChips();
    });
    tabs.appendChild(btn);
  });

  if (search) {
    search.addEventListener('input', () => {
      bookingState.searchQuery = search.value.trim().toLowerCase();
      renderSymptomChips();
    });
    // Enter in the search box should not submit the whole form
    search.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') e.preventDefault();
    });
  }

  grid.addEventListener('click', (e) => {
    const chip = e.target.closest('.symptom-chip');
    if (!chip) return;
    toggleSymptom(chip.dataset.code);
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      bookingState.selectedSymptoms.clear();
      renderSymptomChips();
      renderSelectedSymptoms();
    });
  }

  renderSymptomChips();
  renderSelectedSymptoms();
}

function toggleSymptom(code) {
  const symptom = (window.SYMPTOMS_DATA || []).find((s) => s.code === code);
  if (!symptom) return;
  if (bookingState.selectedSymptoms.has(code)) {
    bookingState.selectedSymptoms.delete(code);
  } else {
    bookingState.selectedSymptoms.set(code, symptom);
  }
  renderSymptomChips();
  renderSelectedSymptoms();
}

function renderSymptomChips() {
  const grid = document.getElementById('symptomChipGrid');
  if (!grid) return;

  const q = bookingState.searchQuery;
  const list = (window.SYMPTOMS_DATA || []).filter((s) => {
    if (q) {
      return (`${s.label} ${s.term} ${s.code} ${s.tags || ''}`).toLowerCase().includes(q);
    }
    return bookingState.activeCategory === 'all' || s.category === bookingState.activeCategory;
  });

  grid.innerHTML = '';
  if (!list.length) {
    const empty = document.createElement('p');
    empty.className = 'symptom-empty';
    empty.textContent = 'No matching symptom. Describe it in your own words in the box below.';
    grid.appendChild(empty);
    return;
  }

  list.forEach((s) => {
    const selected = bookingState.selectedSymptoms.has(s.code);
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'symptom-chip' + (selected ? ' selected' : '') + (s.redFlag ? ' red-flag' : '');
    chip.dataset.code = s.code;
    chip.setAttribute('aria-pressed', selected ? 'true' : 'false');
    chip.title = `ICD-10 ${s.code}: ${s.term}`;
    chip.innerHTML = `
      <span class="chip-check" aria-hidden="true">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5"
          stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </span>
      <span class="chip-label"></span>
      <span class="chip-code"></span>`;
    chip.querySelector('.chip-label').textContent = s.label;
    chip.querySelector('.chip-code').textContent = s.code;
    grid.appendChild(chip);
  });
}

function renderSelectedSymptoms() {
  const box = document.getElementById('selectedSymptomsBox');
  const listEl = document.getElementById('selectedSymptomsList');
  const countEl = document.getElementById('selectedSymptomCount');
  const redFlag = document.getElementById('redFlagAlert');
  if (!box || !listEl) return;

  const selected = Array.from(bookingState.selectedSymptoms.values());
  if (countEl) countEl.textContent = selected.length;
  box.classList.toggle('is-empty', selected.length === 0);

  listEl.innerHTML = '';
  if (!selected.length) {
    const span = document.createElement('span');
    span.className = 'selected-empty-text';
    span.textContent = 'No symptoms selected yet.';
    listEl.appendChild(span);
  } else {
    selected.forEach((s) => {
      const pill = document.createElement('span');
      pill.className = 'selected-pill';
      pill.innerHTML = `<span class="pill-text"></span><small></small>
        <button type="button" class="pill-remove" aria-label="Remove">&times;</button>`;
      pill.querySelector('.pill-text').textContent = s.label;
      pill.querySelector('small').textContent = s.code;
      pill.querySelector('.pill-remove').setAttribute('aria-label', `Remove ${s.label}`);
      pill.querySelector('.pill-remove').addEventListener('click', () => toggleSymptom(s.code));
      listEl.appendChild(pill);
    });
  }

  // Selected-count badge on each category tab
  document.querySelectorAll('.symptom-tab').forEach((tab) => {
    const cat = tab.dataset.category;
    const n = cat === 'all' ? selected.length : selected.filter((s) => s.category === cat).length;
    const badge = tab.querySelector('.tab-count');
    if (badge) {
      badge.textContent = n;
      badge.hidden = n === 0;
    }
  });

  if (redFlag) redFlag.hidden = !selected.some((s) => s.redFlag);
}

/* ==========================================================================
   10. LAB REPORT / MEDICAL RECORD UPLOAD
   ========================================================================== */
function initLabReportUpload() {
  const input = document.getElementById('labReports');
  const zone = document.getElementById('uploadDropzone');
  if (!input || !zone) return;

  input.addEventListener('change', () => {
    addLabFiles(input.files);
    input.value = ''; // allow re-selecting the same file after removal
  });

  ['dragenter', 'dragover'].forEach((evt) =>
    zone.addEventListener(evt, (e) => {
      e.preventDefault();
      zone.classList.add('drag-over');
    })
  );
  ['dragleave', 'drop'].forEach((evt) =>
    zone.addEventListener(evt, (e) => {
      e.preventDefault();
      zone.classList.remove('drag-over');
    })
  );
  zone.addEventListener('drop', (e) => {
    if (e.dataTransfer && e.dataTransfer.files) addLabFiles(e.dataTransfer.files);
  });

  renderLabFiles();
}

function addLabFiles(fileList) {
  const problems = [];
  Array.from(fileList || []).forEach((file) => {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const typeOk = UPLOAD_LIMITS.types.includes(file.type) || UPLOAD_LIMITS.extensions.includes(ext);
    const duplicate = bookingState.labFiles.some((f) => f.name === file.name && f.size === file.size);

    if (duplicate) return;
    if (!typeOk) {
      problems.push(`"${file.name}" isn't a PDF or image.`);
    } else if (file.size > UPLOAD_LIMITS.maxBytes) {
      problems.push(`"${file.name}" is larger than 10 MB.`);
    } else if (bookingState.labFiles.length >= UPLOAD_LIMITS.maxFiles) {
      problems.push(`You can attach up to ${UPLOAD_LIMITS.maxFiles} files.`);
    } else {
      bookingState.labFiles.push(file);
    }
  });

  const errEl = document.getElementById('uploadError');
  if (errEl) {
    const unique = Array.from(new Set(problems));
    errEl.textContent = unique.join(' ');
    errEl.hidden = unique.length === 0;
  }
  renderLabFiles();
}

function renderLabFiles() {
  const listEl = document.getElementById('uploadFileList');
  if (!listEl) return;
  listEl.innerHTML = '';

  bookingState.labFiles.forEach((file, idx) => {
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
    const li = document.createElement('li');
    li.className = 'upload-file-item';
    li.innerHTML = `
      <span class="file-type-badge ${isPdf ? 'pdf' : 'img'}">${isPdf ? 'PDF' : 'IMG'}</span>
      <span class="file-meta"><span class="file-name"></span><span class="file-size"></span></span>
      <button type="button" class="file-remove" aria-label="Remove file">&times;</button>`;
    li.querySelector('.file-name').textContent = file.name;
    li.querySelector('.file-size').textContent = formatBytes(file.size);
    li.querySelector('.file-remove').setAttribute('aria-label', `Remove ${file.name}`);
    li.querySelector('.file-remove').addEventListener('click', () => {
      bookingState.labFiles.splice(idx, 1);
      const errEl = document.getElementById('uploadError');
      if (errEl) errEl.hidden = true;
      renderLabFiles();
    });
    listEl.appendChild(li);
  });
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/* ==========================================================================
   11. CONTACT PREFERENCE (SMS / EMAIL)
   ========================================================================== */
function initContactPreference() {
  const email = document.getElementById('patientEmail');
  const notify = document.getElementById('notifyVia');
  if (!email || !notify) return;

  notify.addEventListener('change', () => {
    bookingState.notifyTouched = true;
    updateEmailRequirement();
  });

  // If the patient types an email and hasn't chosen yet, switch to SMS + Email
  email.addEventListener('input', () => {
    if (!bookingState.notifyTouched && isValidEmail(email.value.trim())) {
      notify.value = 'both';
      updateEmailRequirement();
    }
  });

  updateEmailRequirement();
}

function updateEmailRequirement() {
  const email = document.getElementById('patientEmail');
  const notify = document.getElementById('notifyVia');
  const hint = document.getElementById('emailRequiredHint');
  if (!email || !notify) return;
  const needsEmail = notify.value === 'email' || notify.value === 'both';
  email.required = needsEmail;
  if (hint) hint.textContent = needsEmail ? '*' : '(optional)';
  if (hint) hint.classList.toggle('is-required', needsEmail);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

/* ==========================================================================
   12. VALIDATION & SUBMISSION
   ========================================================================== */
function showFormError(message, field) {
  const el = document.getElementById('formError');
  if (el) {
    el.textContent = message;
    el.hidden = !message;
  }
  document.querySelectorAll('.appointment-form .field-invalid').forEach((f) => f.classList.remove('field-invalid'));
  if (field) {
    field.classList.add('field-invalid');
    field.focus({ preventScroll: false });
  }
}

function validateBookingForm() {
  const name = document.getElementById('patientName');
  const phone = document.getElementById('patientPhone');
  const email = document.getElementById('patientEmail');
  const notify = document.getElementById('notifyVia');
  const date = document.getElementById('consultDate');
  const consent = document.getElementById('consentCheck');

  if (!name.value.trim()) return showFormError('Please enter your full name.', name), false;
  if (phone.value.replace(/\D/g, '').length < 9) return showFormError('Please enter a valid phone number.', phone), false;

  const emailVal = email.value.trim();
  const needsEmail = notify.value === 'email' || notify.value === 'both';
  if (needsEmail && !emailVal) return showFormError('Please enter your email address, or choose "SMS only".', email), false;
  if (emailVal && !isValidEmail(emailVal)) return showFormError('That email address doesn’t look right. Please check it.', email), false;

  const today = new Date().toISOString().split('T')[0];
  if (!date.value || date.value < today) return showFormError('Please choose today or a future date.', date), false;
  if (!consent.checked) return showFormError('Please tick the confirmation box to continue.', consent), false;

  showFormError('');
  return true;
}

function setSubmitState(busy, label) {
  const btn = document.getElementById('submitBookingBtn');
  if (!btn) return;
  btn.disabled = busy;
  btn.classList.toggle('is-loading', busy);
  const lbl = btn.querySelector('.submit-label');
  if (lbl) lbl.textContent = label || 'Confirm & Send to Department Desk';
}

async function uploadLabReports(reference, headers) {
  const uploaded = [];
  const failed = [];

  for (let i = 0; i < bookingState.labFiles.length; i++) {
    const file = bookingState.labFiles[i];
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-80);
    const path = `${reference}/${i + 1}-${safeName}`;
    try {
      const resp = await fetch(`${SUPABASE_URL}/storage/v1/object/${LAB_REPORTS_BUCKET}/${path}`, {
        method: 'POST',
        headers: {
          apikey: headers.apikey,
          Authorization: headers.Authorization,
          'Content-Type': file.type || 'application/octet-stream',
          'x-upsert': 'false'
        },
        body: file
      });
      if (!resp.ok) throw new Error(await resp.text());
      uploaded.push({ path, name: file.name, size: file.size, type: file.type });
    } catch (err) {
      console.error('[Booking] Lab report upload failed:', file.name, err);
      failed.push(file.name);
    }
  }
  return { uploaded, failed };
}

async function handleAppointmentSubmit(e) {
  e.preventDefault();
  if (bookingState.submitting) return;
  if (!validateBookingForm()) return;

  const dept = document.getElementById('hiddenDeptInput')?.value || 'General Medicine';
  const doctor = document.getElementById('hiddenDoctorInput')?.value || 'First Available Specialist';
  const date = document.getElementById('consultDate')?.value;
  const time = document.getElementById('consultTime')?.value;
  const patientName = document.getElementById('patientName')?.value?.trim();
  const patientPhone = document.getElementById('patientPhone')?.value?.trim();
  const patientEmail = document.getElementById('patientEmail')?.value?.trim() || null;
  const notifyVia = document.getElementById('notifyVia')?.value || 'sms';
  const duration = document.getElementById('symptomDuration')?.value || '';
  const severity = document.querySelector('input[name="severity"]:checked')?.value || 'moderate';
  // Fixed: the old code read #consultNotes, which doesn't exist, so notes were never saved
  const notes = document.getElementById('symptomsNote')?.value?.trim() || '';

  const symptoms = Array.from(bookingState.selectedSymptoms.values());
  const urgencyMap = { mild: 'low', moderate: 'medium', severe: 'high' };

  const generatedRef = 'APT-2026-N' + Math.floor(100 + Math.random() * 900);
  const headers = {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json'
  };

  bookingState.submitting = true;
  setSubmitState(true, 'Sending your booking…');

  let uploadResult = { uploaded: [], failed: [] };

  try {
    // 1. Resolve department_id from public.departments
    let departmentId = null;
    const deptResp = await fetch(`${SUPABASE_URL}/rest/v1/departments?select=id,name&is_active=eq.true`, { headers });
    if (deptResp.ok) {
      const depts = await deptResp.json();
      const matched = depts.find(d => d.name.toLowerCase().includes(dept.toLowerCase()) || dept.toLowerCase().includes(d.name.toLowerCase()));
      departmentId = (matched && matched.id) || (depts[0] && depts[0].id) || null;
    }

    // 2. Resolve doctor_id if a specific doctor was chosen
    let doctorId = null;
    if (doctor && !doctor.toLowerCase().includes('first available')) {
      const docResp = await fetch(`${SUPABASE_URL}/rest/v1/doctors?select=id,full_name&is_active=eq.true`, { headers });
      if (docResp.ok) {
        const docs = await docResp.json();
        const matchedDoc = docs.find(d => d.full_name.toLowerCase().includes(doctor.toLowerCase()) || doctor.toLowerCase().includes(d.full_name.toLowerCase()));
        if (matchedDoc) doctorId = matchedDoc.id;
      }
    }

    // 3. Upload lab reports to Supabase Storage (a failed upload doesn't block the booking)
    if (bookingState.labFiles.length) {
      setSubmitState(true, `Uploading ${bookingState.labFiles.length} report(s)…`);
      uploadResult = await uploadLabReports(generatedRef, headers);
      setSubmitState(true, 'Sending your booking…');
    }

    // 4. Readable summary for the department desk (also works on the old table layout)
    const summary = [];
    if (symptoms.length) summary.push('Symptoms (ICD-10): ' + symptoms.map(s => `${s.code} ${s.term} [${s.label}]`).join('; '));
    if (duration) summary.push(`Duration: ${duration}`);
    summary.push(`Severity (patient-reported): ${severity}`);
    if (notes) summary.push(`Patient notes: ${notes}`);
    if (uploadResult.uploaded.length) summary.push(`Lab reports uploaded: ${uploadResult.uploaded.length} (bucket "${LAB_REPORTS_BUCKET}", folder ${generatedRef})`);
    if (uploadResult.failed.length) summary.push(`Reports that failed to upload: ${uploadResult.failed.join(', ')}. Ask patient to bring copies.`);
    summary.push(`Email: ${patientEmail || 'not given'} | Updates via: ${notifyVia}`);
    const symptomsText = summary.join('\n');

    const basePayload = {
      reference_number: generatedRef,
      patient_name: patientName || 'Walk-in Patient',
      patient_phone: patientPhone || 'N/A',
      patient_email: patientEmail,
      department_id: departmentId,
      doctor_id: doctorId,
      preferred_date: date,
      preferred_time: time,
      symptoms: symptomsText,
      status: 'pending'
    };

    const fullPayload = {
      ...basePayload,
      urgency: urgencyMap[severity] || 'medium',
      patient_email: patientEmail,
      notify_via: notifyVia,
      symptom_codes: symptoms.map(s => ({ code: s.code, term: s.term, label: s.label })),
      symptom_duration: duration || null,
      lab_report_paths: uploadResult.uploaded
    };

    // 5. Insert appointment. If the new columns aren't in the table yet (see supabase-setup.sql),
    //    fall back to the original layout. Everything is still in the "symptoms" text.
    let insertResp = await fetch(`${SUPABASE_URL}/rest/v1/appointments`, {
      method: 'POST',
      headers: { ...headers, 'Prefer': 'return=minimal' },
      body: JSON.stringify(fullPayload)
    });

    if (!insertResp.ok && insertResp.status === 400) {
      console.warn('[Booking] Extended insert rejected, retrying with original columns:', await insertResp.text());
      insertResp = await fetch(`${SUPABASE_URL}/rest/v1/appointments`, {
        method: 'POST',
        headers: { ...headers, 'Prefer': 'return=minimal' },
        body: JSON.stringify({ ...basePayload, urgency: 'medium' })
      });
    }

    if (!insertResp.ok) {
      const errText = await insertResp.text();
      throw new Error(errText || `HTTP ${insertResp.status}`);
    }
  } catch (err) {
    console.error('[Booking] Supabase submission failed:', err);
    showFormError('We couldn’t send your booking right now. Please check your connection and try again, or call the General Desk on +233 (0) 240 000 000.');
    bookingState.submitting = false;
    setSubmitState(false);
    return;
  }

  // Success confirmation
  const contactLine = notifyVia === 'sms'
    ? `We'll text updates to ${patientPhone}.`
    : notifyVia === 'email'
      ? `We'll email updates to ${patientEmail}.`
      : `We'll send updates to ${patientPhone} and ${patientEmail}.`;
  const uploadLine = uploadResult.failed.length
    ? `\n\nNote: ${uploadResult.failed.length} report(s) couldn't be uploaded. Please bring copies to your appointment.`
    : uploadResult.uploaded.length ? `\nReports attached: ${uploadResult.uploaded.length}` : '';

  alert(`✓ Booking Submitted!\n\nReference: ${generatedRef}\nDoctor: ${doctor}\nDepartment: ${dept}\nDate & Time: ${date}, ${time} session\n\n${contactLine}${uploadLine}`);

  resetBookingForm();
  bookingState.submitting = false;
  setSubmitState(false);
  closeAppointmentModal();
}

function resetBookingForm() {
  const form = document.getElementById('appointmentForm');
  if (form) form.reset();
  bookingState.selectedSymptoms.clear();
  bookingState.labFiles = [];
  bookingState.searchQuery = '';
  bookingState.activeCategory = 'all';
  bookingState.notifyTouched = false;
  document.querySelectorAll('.symptom-tab').forEach((t) => {
    const on = t.dataset.category === 'all';
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  const errEl = document.getElementById('uploadError');
  if (errEl) errEl.hidden = true;
  renderSymptomChips();
  renderSelectedSymptoms();
  renderLabFiles();
  updateEmailRequirement();
  showFormError('');
}
