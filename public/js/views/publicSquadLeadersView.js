// View: Dedicated Squad Leaders & Talent Directory

window.PublicSquadLeadersView = {
  activeDomain: 'all',

  filterDomain(domain) {
    this.activeDomain = domain;
    document.querySelectorAll('.squad-leader-card').forEach(card => {
      const cardDomain = card.getAttribute('data-domain');
      if (domain === 'all' || cardDomain.includes(domain)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });

    document.querySelectorAll('.domain-pill-btn').forEach(btn => {
      if (btn.getAttribute('data-dom') === domain) {
        btn.classList.add('bg-indigo-600', 'text-white');
        btn.classList.remove('bg-white', 'text-slate-700');
      } else {
        btn.classList.remove('bg-indigo-600', 'text-white');
        btn.classList.add('bg-white', 'text-slate-700');
      }
    });
  },

  render(state) {
    const leaders = [
      {
        id: "SL-01",
        name: "Elena Rostova",
        role: "VP of Engineering & Distributed Systems Lead",
        experience: "ex-Meta & Stripe • 14+ Years",
        photo: "https://lh3.googleusercontent.com/aida/AEtjO1Xi_WNnJJKZetEsWjtQHsQejxED39aZNCO-o1MvgIhBGmapW5ypFKw9wI-FP36P5RgERQDtSpAwJjkMUg1gZUY6cp3QVMjGw_pBeBE139ITzZts7_rZynE475L1XqZccDY5oe4sskXI-eNFb5u303nUMysfgpdHWtgWm4AksUTTh8Ts6AZMlH8qVKdIuzTZiN4h1OqBbFtMsXLiCAJJgH3lPtSfagkI-iPB961kot_98MNjXOvJVWUuBtjO",
        domain: "distributed cloud",
        tags: ["Distributed Systems", "Go / K8s", "Raft Consensus", "AWS Core"],
        velocity: "99.2%",
        rating: "5.0 ★★★★★",
        status: "Active in Sprint #14",
        badge: "Leader Ratified",
        quote: "Sentirx OS cut our architectural review cycles in half. The precision matching paired with manager sign-offs eliminated bottleneck slips entirely."
      },
      {
        id: "SL-02",
        name: "Marcus Vance",
        role: "Lead Systems Architect & Event Mesh Lead",
        experience: "ex-Amazon & Coinbase • 12+ Years",
        photo: "https://lh3.googleusercontent.com/aida/AEtjO1XO3mAP7upAS2KT_yTy5X92cJz6TUBo8afvPpzy2xor4l8GFf6In3ogcWsgtLgbul-u_gcDxHC4AmWb4u7oxfFNPsZNmpIFdwtfztbf386809yM9ULRdxxE0ygwZjz0xy0Qsw5lIe9Z54obFGofhZFhflg-TVqgT35cMSh-l1UvXSf3m1Sro1W6YsL_T0K84zwZfE89cEWS7UY3L2RXqj0SUo2sU8Y5C9De1EqKDwzIXR5iplEC549_xBJl",
        domain: "distributed fintech",
        tags: ["GraphQL Core", "Event Mesh", "Apache Kafka", "Redis Streams"],
        velocity: "98.7%",
        rating: "5.0 ★★★★★",
        status: "Available for Allocation",
        badge: "Top 1% Architect",
        quote: "The automated ledger and timesheet sync is a marvel. Every line of delivered code maps straight to clean deliverables without administrative headaches."
      },
      {
        id: "SL-03",
        name: "Alex Reed",
        role: "Founder & Principal Product Architect",
        experience: "ex-Palantir & Serial Founder • 10+ Years",
        photo: null, // Initials
        initials: "AR",
        domain: "product ai",
        tags: ["Product Strategy", "Autonomous AI", "CP-SAT Systems", "PRD Engineering"],
        velocity: "97.9%",
        rating: "5.0 ★★★★★",
        status: "Engineering Executive",
        badge: "Platform Founder",
        quote: "Our philosophy is simple: multiply the leverage of elite engineers with proactive intelligence, while preserving rigorous human managerial oversight."
      },
      {
        id: "SL-04",
        name: "Priya Nair",
        role: "Senior Fullstack Lead & Payments Specialist",
        experience: "ex-Stripe & Wise • 8+ Years",
        photo: null,
        initials: "PN",
        domain: "fintech frontend",
        tags: ["React 19 / TypeScript", "Node.js", "PostgreSQL", "Stripe Connect"],
        velocity: "98.5%",
        rating: "4.9 ★★★★★",
        status: "60% Free Capacity (Recommended Lead)",
        badge: "Verified Lead",
        quote: "Sentirx's collision guard protects my schedule. I never get overloaded with conflicting deliverables, and delivery stays razor sharp."
      },
      {
        id: "SL-05",
        name: "David Chen",
        role: "Staff DevOps & Security Compliance Architect",
        experience: "ex-Cloudflare & Datadog • 11+ Years",
        photo: null,
        initials: "DC",
        domain: "cloud",
        tags: ["Kubernetes", "Terraform / IAC", "SOC 2 Type II", "HIPAA Vault"],
        velocity: "99.4%",
        rating: "5.0 ★★★★★",
        status: "Active Infrastructure Review",
        badge: "Security Lead",
        quote: "Automated audit logs give our enterprise clients 100% peace of mind. Every deployment links directly to an authorized pull request."
      },
      {
        id: "SL-06",
        name: "Sarah Jenkins",
        role: "Principal Design Systems & UI Architect",
        experience: "ex-Figma & Airbnb • 9+ Years",
        photo: null,
        initials: "SJ",
        domain: "frontend product",
        tags: ["Design Systems", "Tailwind CSS", "Micro-Frontends", "Accessibility"],
        velocity: "99.0%",
        rating: "5.0 ★★★★★",
        status: "Available for Allocation",
        badge: "UX Master",
        quote: "We don't build generic prototypes. We deliver production design tokens and responsive interfaces that integrate seamlessly with backend microservices."
      }
    ];

    return `
      <div class="py-12 px-4 sm:px-8 lg:px-14">
        <!-- Page Header -->
        <div class="max-w-4xl mx-auto text-center mb-12">
          <span class="text-xs font-extrabold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-200/60 px-3.5 py-1.5 rounded-full inline-block mb-4">
            Top 1% Engineering Talent
          </span>
          <h1 class="text-4xl sm:text-5xl font-extrabold text-[#0F2A6B] tracking-tight leading-tight">
            Meet the Verified Architects<br>
            <span class="bg-gradient-to-r from-[#0F2A6B] via-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent">
              Leading Your Technical Sprints
            </span>
          </h1>
          <p class="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Every Sentirx squad leader is rigorously vetted, with proven track records at Meta, Stripe, Amazon, and Google. Matched algorithmically to your tech stack.
          </p>

          <!-- Domain Filter Pills -->
          <div class="mt-8 flex flex-wrap items-center justify-center gap-2">
            <button class="domain-pill-btn px-4 py-2 rounded-full text-xs font-bold transition shadow-sm border border-slate-200 bg-[#2563EB] text-white" data-dom="all" onclick="PublicSquadLeadersView.filterDomain('all')">
              All Disciplines
            </button>
            <button class="domain-pill-btn px-4 py-2 rounded-full text-xs font-bold transition shadow-sm border border-slate-200 bg-white text-slate-700 hover:border-indigo-300" data-dom="distributed" onclick="PublicSquadLeadersView.filterDomain('distributed')">
              Distributed Systems
            </button>
            <button class="domain-pill-btn px-4 py-2 rounded-full text-xs font-bold transition shadow-sm border border-slate-200 bg-white text-slate-700 hover:border-indigo-300" data-dom="cloud" onclick="PublicSquadLeadersView.filterDomain('cloud')">
              Cloud & DevOps
            </button>
            <button class="domain-pill-btn px-4 py-2 rounded-full text-xs font-bold transition shadow-sm border border-slate-200 bg-white text-slate-700 hover:border-indigo-300" data-dom="fintech" onclick="PublicSquadLeadersView.filterDomain('fintech')">
              Fintech & Payments
            </button>
            <button class="domain-pill-btn px-4 py-2 rounded-full text-xs font-bold transition shadow-sm border border-slate-200 bg-white text-slate-700 hover:border-indigo-300" data-dom="frontend" onclick="PublicSquadLeadersView.filterDomain('frontend')">
              Frontend & UI Systems
            </button>
          </div>
        </div>

        <!-- Squad Leaders Cards Grid -->
        <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          ${leaders.map(l => `
            <div class="squad-leader-card bg-white rounded-3xl p-6 border border-slate-200/90 shadow-card-glass hover:shadow-xl hover:border-indigo-300 transition-all flex flex-col justify-between" data-domain="${l.domain}">
              <div>
                <!-- Header Card with Photo and Info -->
                <div class="flex items-center space-x-3.5 mb-4">
                  ${l.photo ? `
                    <img alt="${l.name}" class="w-14 h-14 rounded-2xl object-cover border-2 border-indigo-100 shadow-sm shrink-0" src="${l.photo}">
                  ` : `
                    <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-500 text-white font-extrabold text-lg flex items-center justify-center shadow-md shrink-0">
                      ${l.initials}
                    </div>
                  `}
                  <div class="min-w-0">
                    <h4 class="font-bold text-slate-900 text-sm truncate">${l.name}</h4>
                    <p class="text-xs text-indigo-600 font-semibold truncate">${l.role}</p>
                    <span class="text-[10px] text-slate-400 block">${l.experience}</span>
                  </div>
                </div>

                <!-- Status Badge -->
                <div class="mb-3.5">
                  <span class="inline-flex items-center text-[10px] font-bold px-2.5 py-1 rounded-full ${l.status.includes('Available') || l.status.includes('60%') ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-indigo-50 text-indigo-700 border border-indigo-200'}">
                    <span class="w-1.5 h-1.5 rounded-full mr-1.5 ${l.status.includes('Available') || l.status.includes('60%') ? 'bg-emerald-500 animate-pulse' : 'bg-indigo-500'}"></span>
                    ${l.status}
                  </span>
                </div>

                <!-- Tech Badges -->
                <div class="flex flex-wrap gap-1.5 mb-4">
                  ${l.tags.map(t => `
                    <span class="px-2 py-0.5 rounded text-[9px] font-bold bg-slate-100 text-slate-700 border border-slate-200/60">${t}</span>
                  `).join('')}
                </div>

                <!-- Leader Endorsement / Quote -->
                <p class="text-xs text-slate-600 leading-relaxed italic bg-slate-50 p-3 rounded-2xl border border-slate-100 mb-4">
                  "${l.quote}"
                </p>
              </div>

              <!-- Card Footer with Action -->
              <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span class="text-amber-400 font-bold">${l.rating}</span>
                  <span class="text-[10px] text-slate-400 block font-mono">Velocity: ${l.velocity}</span>
                </div>
                <button class="px-3.5 py-1.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-[11px] transition shadow-xs cursor-pointer" onclick="App.enterWorkspace('#allocation')">
                  Match Squad →
                </button>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Role Pairing Strip -->
        <div class="max-w-5xl mx-auto rounded-2xl bg-gradient-to-r from-[#0F2A6B] via-[#1E40AF] to-[#2563EB] text-white p-8 sm:p-10 border border-blue-400/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-clean-card">
          <div class="max-w-xl">
            <span class="text-[10px] font-bold uppercase tracking-wider text-blue-200 block mb-1">Skill &amp; Capacity Matching</span>
            <h3 class="text-2xl font-extrabold text-white">Availability-First Squad Assignment</h3>
            <p class="text-xs text-blue-100 mt-2 leading-relaxed">
              Match deliverables against verified team proficiencies, active sprint load, and leave schedules, with manager approval required before changes apply.
            </p>
          </div>
          <button class="px-6 py-3 rounded-xl bg-white text-[#0F2A6B] text-xs sm:text-sm font-bold shadow-xs hover:bg-slate-50 transition shrink-0 cursor-pointer border-0" onclick="App.enterWorkspace('#allocation')">
            Open Team Allocation
          </button>
        </div>
      </div>
    `;
  }
};
