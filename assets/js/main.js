/* ==========================================================================
   AXIS LEDGER — MAIN INTERACTIVITY SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  /* ------------------------------------------------------------------------
     1. Sticky Navbar Shrink & Scroll Highlighting (Active State Fix)
     ------------------------------------------------------------------------ */
  const navbar = document.querySelector('.navbar-axis');
  const navLinks = document.querySelectorAll('.nav-links-desktop a');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

  const handleScroll = () => {
    // Shrink navbar on scroll
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Target Sections that correspond to Navbar links
    const targetSectionIds = ['hero', 'approach', 'expertise', 'services', 'calculator', 'journey', 'gallery', 'testimonials', 'assessment', 'why-axis'];
    let currentId = 'hero';

    const scrollPosition = window.scrollY + 220;

    targetSectionIds.forEach(id => {
      const sec = document.getElementById(id);
      if (sec) {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          currentId = id;
        }
      }
    });

    // When near bottom of page, highlight last nav item
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
      currentId = 'why-axis';
    }

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });

    mobileNavLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });

    // Toggle Back to Top button visibility
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (window.scrollY > 250) {
      backToTopBtn?.classList.add('is-visible');
    } else {
      backToTopBtn?.classList.remove('is-visible');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // Floating Back to Top Button Click
  const backToTopBtn = document.getElementById('backToTopBtn');
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Instant active link set on desktop nav click
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Instant active link set on mobile nav click
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', function() {
      mobileNavLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  /* ------------------------------------------------------------------------
     2. Mobile Menu Drawer Toggle
     ------------------------------------------------------------------------ */
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerBackdrop = document.querySelector('.drawer-backdrop');
  const mobileCloseBtn = document.querySelector('.mobile-drawer-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

  const toggleMobileMenu = () => {
    mobileToggle?.classList.toggle('is-active');
    mobileDrawer?.classList.toggle('is-open');
    drawerBackdrop?.classList.toggle('is-active');
  };

  const closeMobileMenu = () => {
    mobileToggle?.classList.remove('is-active');
    mobileDrawer?.classList.remove('is-open');
    drawerBackdrop?.classList.remove('is-active');
  };

  mobileToggle?.addEventListener('click', toggleMobileMenu);
  mobileCloseBtn?.addEventListener('click', closeMobileMenu);
  drawerBackdrop?.addEventListener('click', closeMobileMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

  /* ------------------------------------------------------------------------
     3. Section 3: The Balance Point Unique Deep-Dive Data Map
     ------------------------------------------------------------------------ */
  const capabilityDataMap = {
    "1": {
      num: "01 / CAPABILITY",
      title: "Accounting & Ledger Architecture",
      summary: "Rigorous general ledger management, chart of accounts design, and double-entry transaction integrity.",
      deepdive: "Our accounting framework builds an unshakeable structural backbone for your corporation. We design customized charts of accounts, enforce double-entry journal integrity, and maintain real-time trial balances to ensure every cent is accounted for with microscopic precision.",
      d1: "Customized Chart of Accounts Design & Setup",
      d2: "Automated Trial Balance Verification & Multi-Currency Ledger",
      d3: "Double-Entry Journal Governance & Audit Trails",
      guarantee: "100% Audit Ready & Reconciled"
    },
    "2": {
      num: "02 / CAPABILITY",
      title: "Corporate Tax Planning & Optimization",
      summary: "Proactive corporate tax optimization, deduction structuring, and forward tax schedule planning.",
      deepdive: "Tax planning shouldn't happen at year-end—it requires continuous forward strategy. We analyze your corporate structure, international transactions, and capital expenditure schedules to maximize legitimate tax deductions and shield net earnings from unnecessary liabilities.",
      d1: "Quarterly Corporate Tax Projections & Strategy",
      d2: "Capital Gains, R&D Credits & Depreciation Structuring",
      d3: "Cross-Border, Multi-State & International Tax Deductions",
      guarantee: "35%+ Average Tax Liability Savings"
    },
    "3": {
      num: "03 / CAPABILITY",
      title: "Bookkeeping & Automated Reconciliation",
      summary: "Automated transaction reconciliation, accurate journal entries, and cloud ledger maintenance.",
      deepdive: "Eliminate ledger chaos with continuous transaction ingestion. We integrate directly with your banking channels, payment gateways, and ERP systems to reconcile daily transactions, eliminate duplicates, and maintain real-time financial hygiene.",
      d1: "Daily Bank, Credit Card & Merchant Reconciliation",
      d2: "Accounts Payable & Receivable Automation Workflows",
      d3: "Cloud Ledger Synchronization (Xero / QBO / NetSuite)",
      guarantee: "Zero Reconciliation Lag Guarantee"
    },
    "4": {
      num: "04 / CAPABILITY",
      title: "Financial Reporting & Executive Dashboards",
      summary: "Executive balance sheets, profit & loss analysis, and real-time cash flow statement clarity.",
      deepdive: "Static balance sheets don't provide actionable answers. We transform complex financial data into interactive executive dashboards, delivering clear P&L statements, cash flow modeling, and margin analytics directly to C-suite decision-makers.",
      d1: "Monthly P&L, Balance Sheet & Cash Flow Intelligence",
      d2: "Custom C-Suite KPI & Working Capital Analytics",
      d3: "Scenario Modeling & Profitability Benchmarking",
      guarantee: "Real-Time Executive Visibility"
    },
    "5": {
      num: "05 / CAPABILITY",
      title: "Strategic Business Advisory & Capital Scale",
      summary: "Strategic growth planning, working capital advice, M&A valuation, and risk assessment models.",
      deepdive: "Beyond traditional bookkeeping, our senior partners act as strategic financial advisors. Whether preparing for capital raises, M&A valuation, debt restructuring, or rapid market expansion, we model financial pathways that maximize enterprise value.",
      d1: "M&A Financial Due Diligence & Valuation Models",
      d2: "Capital Allocation & Growth Cash Flow Forecasting",
      d3: "Boardroom Representation & Investor Financial Briefings",
      guarantee: "Strategic Enterprise Scale"
    },
    "6": {
      num: "06 / CAPABILITY",
      title: "Regulatory Compliance & Statutory Audit",
      summary: "Regulatory filing, statutory audit preparation, and complete tax authority alignment.",
      deepdive: "Filing deadlines and regulatory mandates carry severe non-compliance penalties if managed reactively. We oversee statutory compliance, handle official government filings, and prepare complete audit trails to guarantee total legal standing.",
      d1: "Annual Statutory Audit Preparation & Management",
      d2: "Government Filing & Tax Authority Representation",
      d3: "Compliance Risk Assessment & Internal Control Audit",
      guarantee: "Zero Penalty Compliance History"
    }
  };

  const bpModal = document.getElementById('balancePointModal');
  const expertiseNodes = document.querySelectorAll('.expertise-node');

  // Handle modal show event dynamically
  bpModal?.addEventListener('show.bs.modal', (e) => {
    const triggerEl = e.relatedTarget;
    if (!triggerEl) return;

    const capId = triggerEl.getAttribute('data-capability-id') || "1";
    const data = capabilityDataMap[capId] || capabilityDataMap["1"];

    // Update Modal DOM
    const bpNum = document.getElementById('modal-bp-num');
    const bpTitle = document.getElementById('modal-bp-title');
    const bpSummary = document.getElementById('modal-bp-summary');
    const bpDeepdive = document.getElementById('modal-bp-deepdive');
    const bpD1 = document.getElementById('modal-bp-d1');
    const bpD2 = document.getElementById('modal-bp-d2');
    const bpD3 = document.getElementById('modal-bp-d3');
    const bpGuarantee = document.getElementById('modal-bp-guarantee');

    if (bpNum) bpNum.textContent = data.num;
    if (bpTitle) bpTitle.textContent = data.title;
    if (bpSummary) bpSummary.textContent = data.summary;
    if (bpDeepdive) bpDeepdive.textContent = data.deepdive;
    if (bpD1) bpD1.textContent = data.d1;
    if (bpD2) bpD2.textContent = data.d2;
    if (bpD3) bpD3.textContent = data.d3;
    if (bpGuarantee) bpGuarantee.textContent = data.guarantee;

    // Highlight active card
    expertiseNodes.forEach(n => n.classList.remove('is-active'));
    triggerEl.classList.add('is-active');
  });

  /* ------------------------------------------------------------------------
     4. Section 5: Dynamic Services Architecture Hub Switcher
     ------------------------------------------------------------------------ */
  const serviceItems = document.querySelectorAll('.service-orbit-item');
  const mainNode = document.getElementById('main-service-node');
  const mainTitle = document.getElementById('main-service-title');
  const mainDesc = document.getElementById('main-service-desc');
  const m1 = document.getElementById('metric-1');
  const m1Lbl = document.getElementById('metric-1-lbl');
  const m2 = document.getElementById('metric-2');
  const m2Lbl = document.getElementById('metric-2-lbl');
  const m3 = document.getElementById('metric-3');
  const m3Lbl = document.getElementById('metric-3-lbl');

  serviceItems.forEach(item => {
    item.addEventListener('click', () => {
      // Remove active from all
      serviceItems.forEach(s => s.classList.remove('is-active'));
      item.classList.add('is-active');

      // Update contents
      const node = item.getAttribute('data-node') || 'NODE 01 / ANCHOR';
      const title = item.getAttribute('data-title') || '';
      const desc = item.getAttribute('data-desc') || '';
      const metric1 = item.getAttribute('data-m1') || '100%';
      const metric1Lbl = item.getAttribute('data-m1-lbl') || 'Audit Accuracy';
      const metric2 = item.getAttribute('data-m2') || 'Real-Time';
      const metric2Lbl = item.getAttribute('data-m2-lbl') || 'Ledger Sync';
      const metric3 = item.getAttribute('data-m3') || 'Zero Risk';
      const metric3Lbl = item.getAttribute('data-m3-lbl') || 'Compliance';

      if (mainNode) mainNode.textContent = node;
      if (mainTitle) mainTitle.textContent = title;
      if (mainDesc) mainDesc.textContent = desc;

      if (m1) m1.textContent = metric1;
      if (m1Lbl) m1Lbl.textContent = metric1Lbl;
      if (m2) m2.textContent = metric2;
      if (m2Lbl) m2Lbl.textContent = metric2Lbl;
      if (m3) m3.textContent = metric3;
      if (m3Lbl) m3Lbl.textContent = metric3Lbl;
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive Corporate Tax & ROI Savings Calculator Engine
     ------------------------------------------------------------------------ */
  const revSlider = document.getElementById('calc-revenue-slider');
  const taxSlider = document.getElementById('calc-taxrate-slider');
  const structSelect = document.getElementById('calc-structure-select');

  const revVal = document.getElementById('calc-revenue-val');
  const taxVal = document.getElementById('calc-taxrate-val');
  const savingsOutput = document.getElementById('calc-savings-output');
  const effectiveTaxOutput = document.getElementById('calc-effective-tax');

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const updateCalculator = () => {
    if (!revSlider || !taxSlider || !structSelect) return;

    const revenue = parseFloat(revSlider.value);
    const taxRate = parseFloat(taxSlider.value) / 100;
    const optFactor = parseFloat(structSelect.value);

    // Live Badges Display
    if (revVal) revVal.textContent = formatCurrency(revenue);
    if (taxVal) taxVal.textContent = `${taxSlider.value}%`;

    // Calculate Estimated Annual Tax Savings
    const estimatedSavings = Math.round(revenue * taxRate * optFactor);
    
    // Calculate Projected Effective Tax Rate after optimization
    const effectiveRate = Math.max(12, (parseFloat(taxSlider.value) * (1 - optFactor * 0.75))).toFixed(1);

    if (savingsOutput) {
      savingsOutput.textContent = estimatedSavings.toLocaleString('en-US');
    }
    if (effectiveTaxOutput) {
      effectiveTaxOutput.textContent = `${effectiveRate}%`;
    }
  };

  revSlider?.addEventListener('input', updateCalculator);
  taxSlider?.addEventListener('input', updateCalculator);
  structSelect?.addEventListener('change', updateCalculator);
  updateCalculator();

  /* ------------------------------------------------------------------------
     6. Executive Boardroom Client Testimonials Slider Engine
     ------------------------------------------------------------------------ */
  const testimonialsData = [
    {
      quote: '"Axis Ledger restructured our general ledger matrix across 14 global subsidiaries, preserving $1.8M in cross-border tax liabilities in our very first year."',
      author: 'Marcus Vance',
      role: 'Chief Financial Officer at Apex Pay Global',
      initials: 'MV',
      metric: '+$1.8M Tax Capital Preserved'
    },
    {
      quote: '"When acquiring multi-state asset portfolios, rapid financial due diligence is vital. Axis Ledger delivered a 100% audit-ready balance sheet in under 48 hours during M&A negotiations."',
      author: 'Elena Rostova',
      role: 'Managing Director at Apex Capital Partners',
      initials: 'ER',
      metric: '100% Audit Ready in 48 Hours'
    },
    {
      quote: '"Statutory compliance used to keep our board awake at night. Axis Ledger brought absolute structural order, guiding us through a 3-year IRS statutory audit with zero penalties."',
      author: 'David K. Sterling',
      role: 'Chief Executive Officer at BioHealth Dynamics',
      initials: 'DS',
      metric: 'Zero Penalty Audit Pass'
    }
  ];

  let currentSlide = 0;
  const quoteEl = document.getElementById('testimonial-quote');
  const authorNameEl = document.getElementById('testimonial-author-name');
  const authorRoleEl = document.getElementById('testimonial-author-role');
  const initialsEl = document.getElementById('testimonial-avatar-initials');
  const metricEl = document.getElementById('testimonial-metric');
  const dots = document.querySelectorAll('.t-dot');
  const prevBtn = document.getElementById('t-btn-prev');
  const nextBtn = document.getElementById('t-btn-next');
  const cardEl = document.querySelector('.testimonial-glass-card');

  const renderTestimonial = (index) => {
    const data = testimonialsData[index];
    if (!data) return;

    if (cardEl) {
      cardEl.style.opacity = '0.4';
      cardEl.style.transform = 'translateY(4px)';
    }

    setTimeout(() => {
      if (quoteEl) quoteEl.textContent = data.quote;
      if (authorNameEl) authorNameEl.textContent = data.author;
      if (authorRoleEl) authorRoleEl.textContent = data.role;
      if (initialsEl) initialsEl.textContent = data.initials;
      if (metricEl) metricEl.textContent = data.metric;

      dots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === index);
      });

      if (cardEl) {
        cardEl.style.opacity = '1';
        cardEl.style.transform = 'translateY(0)';
      }
    }, 150);
  };

  const nextSlide = () => {
    currentSlide = (currentSlide + 1) % testimonialsData.length;
    renderTestimonial(currentSlide);
  };

  const prevSlide = () => {
    currentSlide = (currentSlide - 1 + testimonialsData.length) % testimonialsData.length;
    renderTestimonial(currentSlide);
  };

  let autoSliderTimer = setInterval(nextSlide, 7000);

  const resetAutoSlider = () => {
    clearInterval(autoSliderTimer);
    autoSliderTimer = setInterval(nextSlide, 7000);
  };

  nextBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    nextSlide();
    resetAutoSlider();
  });

  prevBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    prevSlide();
    resetAutoSlider();
  });

  dots.forEach(dot => {
    dot.addEventListener('click', function(e) {
      e.preventDefault();
      const index = parseInt(this.getAttribute('data-slide') || '0', 10);
      currentSlide = index;
      renderTestimonial(currentSlide);
      resetAutoSlider();
    });
  });

  /* ------------------------------------------------------------------------
     7. Executive Audit Readiness Diagnostic Assessment Engine
     ------------------------------------------------------------------------ */
  const auditBtns = document.querySelectorAll('.audit-opt-btn');
  const scoreNum = document.getElementById('audit-score-num');
  const scoreTitle = document.getElementById('audit-score-title');
  const scoreDesc = document.getElementById('audit-score-desc');
  const scoreCircle = document.getElementById('score-circle');

  const updateAuditScore = () => {
    let totalScore = 0;
    
    // Sum score from selected option per question group
    [1, 2, 3].forEach(qNum => {
      const selected = document.querySelector(`.audit-opt-btn[data-q="${qNum}"].is-selected`);
      if (selected) {
        totalScore += parseInt(selected.getAttribute('data-val') || '0', 10);
      }
    });

    if (scoreNum) scoreNum.textContent = `${totalScore}%`;

    if (totalScore >= 90) {
      if (scoreTitle) scoreTitle.textContent = "Flawless Audit Preparedness";
      if (scoreDesc) scoreDesc.textContent = "Your ledger structure meets top CPA standards. Zero IRS penalty exposure detected.";
      if (scoreCircle) {
        scoreCircle.style.borderColor = "var(--copper-gold)";
        scoreCircle.style.boxShadow = "0 0 30px rgba(197, 139, 57, 0.5)";
      }
    } else if (totalScore >= 50) {
      if (scoreTitle) scoreTitle.textContent = "Moderate Audit Exposure Risk";
      if (scoreDesc) scoreDesc.textContent = "Your business has partial accounting controls. Structural gaps exist in double-entry reconciliation.";
      if (scoreCircle) {
        scoreCircle.style.borderColor = "#D48135";
        scoreCircle.style.boxShadow = "0 0 30px rgba(212, 129, 53, 0.5)";
      }
    } else {
      if (scoreTitle) scoreTitle.textContent = "High Risk — Action Recommended";
      if (scoreDesc) scoreDesc.textContent = "Significant ledger vulnerabilities detected. High exposure to statutory audit penalties.";
      if (scoreCircle) {
        scoreCircle.style.borderColor = "#E74C3C";
        scoreCircle.style.boxShadow = "0 0 30px rgba(231, 76, 60, 0.5)";
      }
    }
  };

  auditBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const qNum = this.getAttribute('data-q');
      document.querySelectorAll(`.audit-opt-btn[data-q="${qNum}"]`).forEach(b => b.classList.remove('is-selected'));
      this.classList.add('is-selected');
      updateAuditScore();
    });
  });

  updateAuditScore();

  /* ------------------------------------------------------------------------
     8. Contact Form Handler (Modal)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('axisContactForm');
  const successAlert = document.getElementById('formSuccessAlert');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      if (successAlert) {
        successAlert.classList.remove('d-none');
      }
      
      contactForm.reset();
      
      setTimeout(() => {
        if (successAlert) {
          successAlert.classList.add('d-none');
        }
        const modalEl = document.getElementById('contactModal');
        if (modalEl && typeof bootstrap !== 'undefined') {
          const bsModal = bootstrap.Modal.getInstance(modalEl);
          bsModal?.hide();
        }
      }, 3500);
    });
  }

  /* ------------------------------------------------------------------------
     9. Executive AI Advisory & WhatsApp Chat Engine
     ------------------------------------------------------------------------ */
  const aiChatTriggerBtn = document.getElementById('aiChatTriggerBtn');
  const aiChatCloseBtn = document.getElementById('aiChatCloseBtn');
  const aiChatWindow = document.getElementById('aiChatWindow');
  const aiChatForm = document.getElementById('aiChatForm');
  const aiChatInput = document.getElementById('aiChatInput');
  const aiChatBody = document.getElementById('aiChatBody');
  const quickPrompts = document.querySelectorAll('.quick-prompt-btn');

  const toggleAiChat = () => {
    aiChatWindow?.classList.toggle('is-open');
  };

  aiChatTriggerBtn?.addEventListener('click', toggleAiChat);
  aiChatCloseBtn?.addEventListener('click', toggleAiChat);

  const appendUserMessage = (text) => {
    if (!aiChatBody) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg msg-user';
    msgDiv.innerHTML = `<div class="msg-bubble">${text}</div>`;
    aiChatBody.appendChild(msgDiv);
    aiChatBody.scrollTop = aiChatBody.scrollHeight;
  };

  const appendAiMessage = (htmlContent) => {
    if (!aiChatBody) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg msg-ai';
    msgDiv.innerHTML = `<div class="msg-bubble">${htmlContent}</div>`;
    aiChatBody.appendChild(msgDiv);
    if (typeof lucide !== 'undefined') lucide.createIcons();
    aiChatBody.scrollTop = aiChatBody.scrollHeight;
  };

  const processAiQuery = (queryText) => {
    appendUserMessage(queryText);

    // Typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-msg msg-ai temp-typing';
    typingDiv.innerHTML = `<div class="msg-bubble text-muted-warm font-mono tiny"><span class="badge-dot"></span> Axis AI is analyzing...</div>`;
    aiChatBody?.appendChild(typingDiv);
    if (aiChatBody) aiChatBody.scrollTop = aiChatBody.scrollHeight;

    setTimeout(() => {
      typingDiv.remove();

      const lower = queryText.toLowerCase();
      let responseHtml = "";

      const waSvg = `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" class="me-1"><path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.762.459 3.48 1.333 5.001L2 22l5.12-1.337c1.472.802 3.136 1.226 4.888 1.227h.004c5.505 0 9.988-4.478 9.989-9.984 0-2.668-1.037-5.176-2.924-7.062A9.923 9.923 0 0 0 12.012 2zm0 1.66c2.222 0 4.312.866 5.882 2.437a8.273 8.273 0 0 1 2.434 5.877c-.001 4.588-3.734 8.322-8.322 8.322h-.003c-1.467 0-2.905-.393-4.16-1.137l-.298-.176-3.09.808.823-3.007-.193-.308a8.258 8.258 0 0 1-1.265-4.321c.001-4.588 3.734-8.323 8.322-8.323zm-3.666 4.22c-.225 0-.585.084-.891.423-.306.338-1.17 1.144-1.17 2.788 0 1.643 1.2 3.232 1.367 3.457.167.225 2.36 3.604 5.717 5.056.8.346 1.424.553 1.91.708.804.255 1.536.219 2.115.133.645-.096 1.986-.812 2.266-1.597.28-.785.28-1.458.196-1.6-.084-.142-.308-.226-.645-.395-.337-.168-1.986-.98-2.294-1.092-.308-.112-.533-.168-.758.168-.225.338-.871 1.092-1.067 1.316-.196.225-.393.253-.73.084-.337-.168-1.423-.525-2.71-1.673-1.002-.893-1.678-1.996-1.874-2.333-.196-.338-.021-.52.148-.687.152-.152.337-.394.506-.59.168-.196.225-.338.337-.563.112-.225.056-.422-.028-.59-.084-.168-.758-1.828-1.039-2.502-.273-.655-.551-.566-.758-.576l-.645-.01z"/></svg>`;

      if (lower.includes('tax') || lower.includes('yield') || lower.includes('rate')) {
        responseHtml = `Axis Ledger's architectural deduction matrix identifies pass-through and multi-entity tax credits, averaging <strong>35%+ net tax liability reduction</strong>.<br><br><a href="https://wa.me/18005552947?text=Hello%20Axis%20Ledger,%20I'd%20like%20to%20discuss%20our%20corporate%20tax%20rate." target="_blank" class="whatsapp-header-btn mt-1 text-decoration-none">${waSvg} Chat on WhatsApp</a>`;
      } else if (lower.includes('audit') || lower.includes('forensic')) {
        responseHtml = `Our double-entry trial balance system guarantees <strong>100% CPA audit readiness</strong> with zero penalty exposure.<br><br><a href="https://wa.me/18005552947?text=Hello%20Axis%20Ledger,%20I'd%20like%20to%20schedule%20an%20audit%20readiness%20review." target="_blank" class="whatsapp-header-btn mt-1 text-decoration-none">${waSvg} Connect on WhatsApp</a>`;
      } else if (lower.includes('book') || lower.includes('consult') || lower.includes('partner')) {
        responseHtml = `I can connect you directly with an Axis Ledger senior partner for a private consultation.<br><br><a href="https://wa.me/18005552947?text=Hello%20Axis%20Ledger,%20I'd%20like%20to%20book%20a%20partner%20advisory%20session." target="_blank" class="whatsapp-header-btn mt-1 text-decoration-none">${waSvg} Open WhatsApp Chat</a>`;
      } else {
        responseHtml = `Axis Ledger provides architectural accounting, tax advisory, and C-suite reporting. How would you like to proceed?<br><br><a href="https://wa.me/18005552947?text=Hello%20Axis%20Ledger,%20I%20have%20a%20custom%20financial%20query." target="_blank" class="whatsapp-header-btn mt-1 text-decoration-none">${waSvg} Talk on WhatsApp</a>`;
      }

      appendAiMessage(responseHtml);
    }, 700);
  };

  aiChatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = aiChatInput?.value.trim();
    if (query) {
      processAiQuery(query);
      if (aiChatInput) aiChatInput.value = '';
    }
  });

  quickPrompts.forEach(btn => {
    btn.addEventListener('click', function() {
      const prompt = this.getAttribute('data-prompt');
      if (prompt) processAiQuery(prompt);
    });
  });

  /* ------------------------------------------------------------------------
     10. Animated Live Number Counter Engine
     ------------------------------------------------------------------------ */
  const animateCounter = (el) => {
    const targetStr = el.getAttribute('data-count') || '0';
    const target = parseFloat(targetStr);
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const isDecimal = targetStr.includes('.');
    const duration = 2000;
    const startTime = performance.now();

    const updateValue = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease Out Quart easing curve for smooth executive feel
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const currentValue = target * easeProgress;

      if (isDecimal) {
        el.textContent = `${prefix}${currentValue.toFixed(2)}${suffix}`;
      } else {
        el.textContent = `${prefix}${Math.round(currentValue)}${suffix}`;
      }

      if (progress < 1) {
        requestAnimationFrame(updateValue);
      } else {
        el.textContent = `${prefix}${target}${suffix}`;
      }
    };

    requestAnimationFrame(updateValue);
  };

  const observerOptions = {
    threshold: 0.35
  };

  const motionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll('.stat-number[data-count]');
        counters.forEach(counter => animateCounter(counter));
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const motionSection = document.getElementById('motion');
  if (motionSection) motionObserver.observe(motionSection);

});
