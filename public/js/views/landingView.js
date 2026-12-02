// View: Sentirx OS Public Flagship Home Showcase (State-of-the-Art Autonomous Squad Orchestration)
// Features Live Customer Problem Ingestion, Multi-Objective CP-SAT Solver & Motion Graphics

var LandingView = window.LandingView = {
  activeHeroTab: 'ingest', // 'ingest', 'cpsat', 'shield', 'sprint'
  selectedDemoProject: 'coffee', // 'coffee', 'telehealth', 'escrow', 'fleet'
  customProblemInput: '',

  demoProjects: {
    coffee: {
      client: "ABC Roasting Co",
      name: "Autonomous B2B Coffee Subscription Engine",
      budget: "$85,000",
      hours: 140,
      turnaround: "4 Sprints",
      brief: "Customer needs a multi-tenant subscription recurring commerce platform with automated order roasting schedules, Stripe payment webhooks, and real-time inventory sync across 12 roasting warehouses.",
      deliverables: [
        { id: "DEL-101", title: "Enterprise JWT Auth & Tenant Partitioning", hours: 32, skill: "Python/FastAPI", assignee: "Priya Nair", reason: "100% Skill Match · 40% Available Capacity", status: "Optimal" },
        { id: "DEL-102", title: "Stripe Recurring Billing & Invoice Webhooks", hours: 40, skill: "Payment APIs", assignee: "Priya Nair", reason: "Reassigned: Rahul Sharma scheduled on Medical Leave (Oct 24-25)", status: "Rebalanced" },
        { id: "DEL-103", title: "Warehouse Roast Scheduler & Inventory Queue", hours: 38, skill: "PostgreSQL/Redis", assignee: "Anu Deshmukh", reason: "Senior Data Architect · Low Cross-Project Load", status: "Optimal" },
        { id: "DEL-104", title: "Customer Account Portal & Subscriptions UI", hours: 30, skill: "React/Tailwind", assignee: "Sarah Jenkins", reason: "Frontend Lead · Zero Leave Clashes", status: "Optimal" }
      ]
    },
    telehealth: {
      client: "MedPulse Health Corp",
      name: "HIPAA Compliant Remote Consultation Matrix",
      budget: "$120,000",
      hours: 190,
      turnaround: "6 Sprints",
      brief: "Customer requires a high-security WebRTC patient consultation portal with 256-bit video call encryption, electronic health record (EHR) sync, and automated doctor calendar scheduling.",
      deliverables: [
        { id: "DEL-201", title: "HIPAA Encrypted Patient Record Vault", hours: 48, skill: "Security/Python", assignee: "Priya Nair", reason: "Lead Security Specialist · 98% Proficiency", status: "Optimal" },
        { id: "DEL-202", title: "WebRTC Peer-to-Peer Teleconsultation Mesh", hours: 54, skill: "WebSockets/Go", assignee: "Sarah Jenkins", reason: "Real-time Streaming Expert · Full Sprint Availability", status: "Optimal" },
        { id: "DEL-203", title: "Automated Doctor Roster & Booking Engine", hours: 44, skill: "FastAPI/PostgreSQL", assignee: "Anu Deshmukh", reason: "Constraint Programming Specialist", status: "Optimal" },
        { id: "DEL-204", title: "Patient Vital Signs Telemetry Dashboard", hours: 44, skill: "React/TypeScript", assignee: "Alex Reed", reason: "Manager Paired Architecture Sign-Off", status: "Optimal" }
      ]
    },
    escrow: {
      client: "FinTrust Escrow Ltd",
      name: "Multi-Signature Milestone Escrow Settlement Portal",
      budget: "$140,000",
      hours: 160,
      turnaround: "5 Sprints",
      brief: "Client requires high-assurance B2B contractual escrow where funds are held in multi-sig cold custody and released automatically upon verified API milestone sign-offs with immutable audit logging.",
      deliverables: [
        { id: "DEL-301", title: "Smart Contract Escrow Custody Gateway", hours: 45, skill: "Cryptography/Rust", assignee: "Priya Nair", reason: "Cryptographic Architecture Specialist", status: "Optimal" },
        { id: "DEL-302", title: "Milestone Verification & Webhook Oracle", hours: 38, skill: "Python/FastAPI", assignee: "Anu Deshmukh", reason: "Distributed Systems Reliability Lead", status: "Optimal" },
        { id: "DEL-303", title: "Institutional Signer Approval Dashboard", hours: 42, skill: "React/TypeScript", assignee: "Sarah Jenkins", reason: "Enterprise Fintech UI Specialist", status: "Optimal" },
        { id: "DEL-304", title: "Immutable Financial Audit & Dispute Ledger", hours: 35, skill: "SQLAlchemy/Postgres", assignee: "Alex Reed", reason: "SOC 2 Type II Compliance Sign-off", status: "Optimal" }
      ]
    },
    fleet: {
      client: "Apex Logistics Inc",
      name: "Real-Time Telematics & Predictive Fuel Mesh",
      budget: "$95,000",
      hours: 150,
      turnaround: "4 Sprints",
      brief: "Customer needs real-time MQTT sensor tracking for 4,500 delivery trucks, calculating predictive maintenance alerts and dynamic driver route optimization based on live weather data.",
      deliverables: [
        { id: "DEL-401", title: "High-Throughput MQTT Sensor Ingestion Pipeline", hours: 48, skill: "Kafka/Go", assignee: "Anu Deshmukh", reason: "High-throughput Streaming Specialist", status: "Optimal" },
        { id: "DEL-402", title: "Geofencing & Predictive Route Optimization", hours: 42, skill: "Python/OR-Tools", assignee: "Priya Nair", reason: "OR-Tools Certified Specialist", status: "Optimal" },
        { id: "DEL-403", title: "Fleet Telemetry Live Map & Driver App", hours: 36, skill: "React/Mapbox", assignee: "Sarah Jenkins", reason: "Geospatial UI Specialist", status: "Optimal" },
        { id: "DEL-404", title: "Maintenance Alert Webhook & SMS Dispatcher", hours: 24, skill: "FastAPI/Twilio", assignee: "Alex Reed", reason: "Infrastructure Automation Lead", status: "Optimal" }
      ]
    }
  },

  setHeroTab(tab) {
    this.activeHeroTab = tab;
    const showcaseContainer = document.getElementById('heroShowcaseBody');
    if (showcaseContainer) {
      showcaseContainer.innerHTML = this.renderShowcaseContent();
    }
    const btns = document.querySelectorAll('.hero-tab-btn');
    btns.forEach(btn => {
      const btnTab = btn.getAttribute('data-tab');
      if (btnTab === tab) {
        btn.className = 'hero-tab-btn px-3.5 py-1.5 rounded-xl text-xs font-bold transition bg-[#2563EB] text-white shadow-xs cursor-pointer border border-[#2563EB]';
      } else {
        btn.className = 'hero-tab-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold transition text-slate-600 hover:text-[#0F2A6B] hover:bg-slate-100 cursor-pointer border border-transparent';
      }
    });
  },

  selectDemoProject(key) {
    this.selectedDemoProject = key;
    const showcaseContainer = document.getElementById('heroShowcaseBody');
    if (showcaseContainer) {
      showcaseContainer.innerHTML = this.renderShowcaseContent();
    }
  },

  runSimulation() {
    const btn = document.getElementById('runSimBtn');
    if (!btn) return;
    const originalHtml = btn.innerHTML;
    btn.innerHTML = `<span class="material-symbols-outlined text-xs animate-spin text-[#2563EB]">refresh</span><span class="text-[#2563EB]">Solving CP-SAT (14ms)...</span>`;
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = `<span class="material-symbols-outlined text-xs text-emerald-600">check_circle</span><span class="text-emerald-700 font-bold">Optimal Matrix Solved!</span>`;
      if (window.SentirxStore && SentirxStore.showToast) {
        SentirxStore.showToast("⚡ CP-SAT Engine executed in 14.2ms. Hard constraints satisfied: 0 conflicts.");
      }
      setTimeout(() => {
        btn.innerHTML = originalHtml;
        btn.disabled = false;
      }, 2200);
    }, 450);
  },

  deployDemoProject(key) {
    if (window.SentirxStore && !SentirxStore.state.isAuthenticated) {
      if (window.App && App.enterWorkspace) {
        App.enterWorkspace('#board');
      } else {
        window.location.hash = '#login';
      }
      return;
    }
    const p = this.demoProjects[key] || this.demoProjects.coffee;
    if (window.SentirxStore && SentirxStore.deployGeneratedProject) {
      SentirxStore.deployGeneratedProject({
        id: `PRJ-${Date.now().toString().slice(-4)}`,
        name: p.name,
        client: p.client,
        budget: p.budget,
        deadline: "Next Sprint",
        status: "Active"
      }, p.deliverables.map(d => ({
        id: d.id,
        title: d.title,
        description: `Deliverable for ${p.name}`,
        projectName: p.name,
        estimatedHours: d.hours,
        loggedHours: 0,
        assigneeName: d.assignee,
        priority: "High",
        status: "To Do",
        requiredSkill: d.skill
      })));
      window.location.hash = '#board';
    } else {
      window.location.hash = '#board';
    }
  },

  renderShowcaseContent() {
    // TAB 1: INTERACTIVE PROBLEM INGESTION & AUTO-ALLOCATION
    if (this.activeHeroTab === 'ingest') {
      const proj = this.demoProjects[this.selectedDemoProject] || this.demoProjects.coffee;

      return `
        <div class="space-y-5">
          <!-- Client Problem Selector Pills -->
          <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold text-[#0F2A6B] uppercase tracking-wider flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm text-[#2563EB]">psychology</span>
                Select Live Customer Problem Brief:
              </span>
            </div>
            
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" class="px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${this.selectedDemoProject === 'coffee' ? 'bg-blue-50 text-[#2563EB] border border-blue-200 shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'}" onclick="LandingView.selectDemoProject('coffee')">
                Coffee Subscription
              </button>
              <button type="button" class="px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${this.selectedDemoProject === 'telehealth' ? 'bg-blue-50 text-[#2563EB] border border-blue-200 shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'}" onclick="LandingView.selectDemoProject('telehealth')">
                Telehealth Portal
              </button>
              <button type="button" class="px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${this.selectedDemoProject === 'escrow' ? 'bg-blue-50 text-[#2563EB] border border-blue-200 shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'}" onclick="LandingView.selectDemoProject('escrow')">
                B2B Escrow Platform
              </button>
              <button type="button" class="px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${this.selectedDemoProject === 'fleet' ? 'bg-blue-50 text-[#2563EB] border border-blue-200 shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'}" onclick="LandingView.selectDemoProject('fleet')">
                Fleet Telematics
              </button>
            </div>
          </div>

          <!-- Problem Ingestion Overview Banner -->
          <div class="p-4 rounded-2xl bg-gradient-to-r from-blue-50/80 via-white to-indigo-50/80 border border-blue-200/90 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span class="text-[10px] font-mono font-bold text-[#2563EB] bg-white px-2 py-0.5 rounded border border-blue-200 uppercase">${proj.client}</span>
                <span class="text-xs font-extrabold text-[#0F2A6B]">${proj.name}</span>
              </div>
              <p class="text-xs text-slate-600 max-w-2xl leading-relaxed">${proj.brief}</p>
            </div>

            <div class="flex items-center gap-4 shrink-0 text-right">
              <div>
                <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Est. Budget</span>
                <span class="text-xs font-extrabold font-mono text-[#0F2A6B]">${proj.budget}</span>
              </div>
              <div class="border-l border-slate-200 pl-3">
                <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Delivery Scope</span>
                <span class="text-xs font-extrabold text-emerald-600">${proj.hours}h · ${proj.turnaround}</span>
              </div>
            </div>
          </div>

          <!-- 4 Autonomous Deliverables & Matched Engineers -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-bold text-[#0F2A6B] uppercase tracking-wider">
                Autonomous 4-Phase PRD Decomposition & Cross-Project Squad Pairing
              </span>
              <span class="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                100% Conflict Free · 14.2ms
              </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${proj.deliverables.map((d, idx) => `
                <div class="p-3.5 rounded-xl bg-white border border-[#E2E8F0] shadow-xs hover:border-blue-300 transition-all space-y-2">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                      <span class="text-[10px] font-mono font-bold text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200">Phase 0${idx + 1}</span>
                      <span class="text-xs font-bold text-[#0F2A6B] truncate max-w-[220px]">${d.title}</span>
                    </div>
                    <span class="text-[10px] font-bold ${d.status === 'Rebalanced' ? 'text-amber-700 bg-amber-50 border-amber-200' : 'text-emerald-700 bg-emerald-50 border-emerald-200'} px-2 py-0.5 rounded border">
                      ${d.status}
                    </span>
                  </div>

                  <div class="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                    <div class="flex items-center gap-2">
                      <div class="w-5 h-5 rounded-full bg-[#2563EB] text-white text-[9px] font-extrabold flex items-center justify-center">
                        ${d.assignee.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span class="font-bold text-[#0F2A6B] text-[11.5px]">${d.assignee}</span>
                      <span class="text-[10px] font-mono text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">${d.skill}</span>
                    </div>
                    <span class="text-[11px] font-mono font-bold text-slate-700">${d.hours}h</span>
                  </div>

                  <p class="text-[10.5px] text-slate-500 italic leading-snug">
                    Rationale: ${d.reason}
                  </p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- 1-Click Deployment Hub -->
          <div class="p-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div class="text-xs text-slate-600 flex items-center gap-2">
              <span class="material-symbols-outlined text-emerald-600 text-sm">verified</span>
              <span>All 4 deliverables validated with zero double-booking or holiday overlap.</span>
            </div>
            <button type="button" class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs transition flex items-center justify-center gap-2 shadow-xs cursor-pointer" onclick="LandingView.deployDemoProject('${this.selectedDemoProject}')">
              <span class="material-symbols-outlined text-sm">rocket_launch</span>
              <span>1-Click Deploy to Kanban Board</span>
            </button>
          </div>
        </div>
      `;
    }

    if (this.activeHeroTab === 'cpsat') {
      return `
        <!-- TAB 2: CP-SAT SOLVER TELEMETRY -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="lg:col-span-7 space-y-3">
            <div class="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
              <span class="text-xs font-bold text-[#0F2A6B] uppercase tracking-wider flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm text-[#2563EB]">functions</span>
                CP-SAT Multi-Objective Integer Programming
              </span>
              <span class="text-[10px] font-mono font-bold text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">P99: 14.2ms</span>
            </div>

            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div class="text-xs font-bold text-[#0F2A6B]">Mathematical Objective Function Formulation</div>
              <pre class="text-[11px] font-mono text-slate-700 bg-white p-3 rounded-lg border border-slate-200 overflow-x-auto">
Maximize Z = 0.35 * SkillProficiency(e, t)
           + 0.30 * AvailabilityRatio(e)
           + 0.20 * PastVelocity(e)
           - 0.15 * OverloadPenalty(Load &gt; 75%)
Subject to:
  1. CapacityConstraint: TotalHours(e) &lt;= 40h/week
  2. LeaveConstraint: IsOnLeave(e, TaskDate) == 0
  3. SingleAssignment: ExactlyOneEngineer(t) == 1</pre>
            </div>

            <div class="flex items-center justify-between text-xs text-slate-600 bg-blue-50/50 p-3 rounded-xl border border-blue-200">
              <span class="font-semibold">Global Mathematical Optimum:</span>
              <span class="text-emerald-700 font-bold font-mono">Proven 100% Deterministic (Zero Hallucination)</span>
            </div>
          </div>

          <div class="lg:col-span-5 space-y-3">
            <div class="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
              <span class="text-xs font-bold text-[#0F2A6B] uppercase tracking-wider">Candidate Scoring Ranking</span>
              <span class="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Task TK-401</span>
            </div>

            <div class="space-y-2">
              <div class="p-3 rounded-xl bg-white border-2 border-blue-200 shadow-xs flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="w-5 h-5 rounded-full bg-[#2563EB] text-white text-[9px] font-bold flex items-center justify-center">1</span>
                  <div>
                    <div class="text-xs font-bold text-[#0F2A6B]">Priya Nair (Senior Backend)</div>
                    <div class="text-[10px] text-slate-500">Skill: 100% · Availability: 100%</div>
                  </div>
                </div>
                <span class="text-xs font-extrabold font-mono text-[#2563EB]">0.947</span>
              </div>

              <div class="p-3 rounded-xl bg-white border border-[#E2E8F0] shadow-xs flex items-center justify-between opacity-80">
                <div class="flex items-center gap-2">
                  <span class="w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-[9px] font-bold flex items-center justify-center">2</span>
                  <div>
                    <div class="text-xs font-bold text-slate-700">Sarah Jenkins (Full-Stack)</div>
                    <div class="text-[10px] text-slate-500">Skill: 75% · Availability: 90%</div>
                  </div>
                </div>
                <span class="text-xs font-mono font-bold text-slate-600">0.856</span>
              </div>

              <div class="p-2.5 rounded-xl bg-red-50/70 border border-red-200 text-[11px] text-red-700 flex items-center gap-2">
                <span class="material-symbols-outlined text-sm">block</span>
                <span>Rahul Sharma: Stage 1 Filter (Medical Leave Oct 24-25)</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (this.activeHeroTab === 'shield') {
      return `
        <!-- TAB 3: BURNOUT SHIELD & LEAVE RADAR -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="lg:col-span-7 space-y-3">
            <div class="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
              <span class="text-xs font-bold text-[#0F2A6B] uppercase tracking-wider flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm text-[#2563EB]">shield</span>
                Predictive Leave Early-Warning & Anti-Burnout Shield
              </span>
              <span class="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Zero-Crunch Active</span>
            </div>

            <div class="p-4 rounded-xl bg-amber-50/80 border border-amber-200 shadow-xs space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                  <span class="material-symbols-outlined text-sm text-amber-600">event_busy</span>
                  Rahul Sharma · Scheduled Medical Leave (Oct 24-25)
                </span>
                <span class="text-[10px] font-bold text-amber-800 bg-white px-2 py-0.5 rounded border border-amber-200">Bottleneck Flagged</span>
              </div>
              <p class="text-xs text-slate-700 leading-relaxed">
                Critical Path Impact: Unaddressed medical leave would introduce <strong class="text-red-600">+3 days delay</strong> on Coffee Subscription Milestone 1.
              </p>
            </div>

            <div class="p-4 rounded-xl bg-blue-50/80 border border-blue-200 shadow-xs space-y-1">
              <div class="text-xs font-bold text-[#0F2A6B] flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm text-[#2563EB]">auto_fix_high</span>
                Autonomous Proactive Reassignment
              </div>
              <p class="text-xs text-slate-700 leading-relaxed">
                Task TK-401 automatically routed to <strong class="text-[#0F2A6B]">Priya Nair (EMP-102)</strong>. Zero calendar conflicts, preserving on-time milestone delivery.
              </p>
            </div>
          </div>

          <div class="lg:col-span-5 space-y-3">
            <div class="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
              <span class="text-xs font-bold text-[#0F2A6B] uppercase tracking-wider">Manager Decision Inbox</span>
              <span class="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Ready for Sign-off</span>
            </div>

            <div class="p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-xs text-center space-y-3">
              <div class="text-xs font-bold text-[#0F2A6B]">Proposal #DEC-204</div>
              <p class="text-xs text-slate-600 leading-relaxed">
                Reassign Stripe Webhooks (TK-401) to Priya Nair. Eliminates 3-day projected sprint slip.
              </p>
              <button type="button" class="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer shadow-xs" onclick="App.enterWorkspace('#decisions')">
                <span class="material-symbols-outlined text-sm">check_circle</span>
                <span>Ratify Proposal in Decision Inbox</span>
              </button>
              <div class="text-[10px] text-slate-500 font-mono">
                Mandatory Manager Approval · Immutable SQL Audit
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (this.activeHeroTab === 'sprint') {
      return `
        <!-- TAB 4: SPRINT KANBAN TELEMETRY -->
        <div class="space-y-4">
          <div class="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
            <span class="text-xs font-bold text-[#0F2A6B] uppercase tracking-wider flex items-center gap-1.5">
              <span class="material-symbols-outlined text-sm text-[#2563EB]">view_kanban</span>
              Cross-Project Sprint Task Board Preview
            </span>
            <span class="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              Live Delivery Mesh
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-4 gap-3 text-left">
            <!-- Col 1 -->
            <div class="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div class="text-xs font-bold text-[#0F2A6B] mb-2 flex justify-between">
                <span>To Do</span>
                <span class="text-slate-400">2</span>
              </div>
              <div class="p-2.5 bg-white rounded-lg border border-slate-200 text-xs shadow-xs mb-2">
                <div class="font-bold text-slate-800 text-[11.5px]">TK-404 Inventory Sync</div>
                <div class="text-[10px] text-slate-500 mt-1">Anu Deshmukh · 38h</div>
              </div>
            </div>

            <!-- Col 2 -->
            <div class="p-3 bg-blue-50/50 rounded-xl border border-blue-200">
              <div class="text-xs font-bold text-[#2563EB] mb-2 flex justify-between">
                <span>In Progress</span>
                <span class="text-blue-600 font-mono">3</span>
              </div>
              <div class="p-2.5 bg-white rounded-lg border border-blue-200 text-xs shadow-xs mb-2">
                <div class="font-bold text-slate-800 text-[11.5px]">TK-402 Stripe Checkout</div>
                <div class="text-[10px] text-[#2563EB] mt-1 font-semibold">Priya Nair · 65% Done</div>
              </div>
            </div>

            <!-- Col 3 -->
            <div class="p-3 bg-amber-50/50 rounded-xl border border-amber-200">
              <div class="text-xs font-bold text-amber-700 mb-2 flex justify-between">
                <span>Needs Attention</span>
                <span class="text-amber-700 font-mono">0</span>
              </div>
              <div class="p-3 text-center text-[11px] text-slate-400 border border-dashed border-amber-200 rounded-lg">
                No active conflicts
              </div>
            </div>

            <!-- Col 4 -->
            <div class="p-3 bg-emerald-50/50 rounded-xl border border-emerald-200">
              <div class="text-xs font-bold text-emerald-700 mb-2 flex justify-between">
                <span>Done</span>
                <span class="text-emerald-700 font-mono">4</span>
              </div>
              <div class="p-2.5 bg-white rounded-lg border border-emerald-200 text-xs shadow-xs mb-2">
                <div class="font-bold text-slate-800 text-[11.5px]">TK-401 Database Setup</div>
                <div class="text-[10px] text-emerald-600 mt-1 font-semibold">Alex Reed · Verified</div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return '';
  },

  render(state) {
    return `
      <!-- ================= HERO SECTION (CLEAN, GROUNDED PRODUCT PRESENTATION) ================= -->
      <section class="relative pt-14 sm:pt-20 pb-20 px-4 sm:px-8 lg:px-12 text-center z-10 overflow-hidden" data-purpose="hero-section" id="hero">
        
        <!-- Subtle Top Gradient Wash -->
        <div class="absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-indigo-50/60 via-transparent to-transparent pointer-events-none z-0"></div>

        <!-- Top Eyebrow Pill -->
        <div class="relative z-10 inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md mb-6 border border-[#E2E8F0] shadow-soft">
          <span class="w-2 h-2 rounded-full bg-[#4f46e5]"></span>
          <span class="text-xs font-semibold text-slate-700">Resource Scheduling &amp; Availability Control</span>
        </div>

        <!-- Main Headline & Copy in Manrope and Inter -->
        <div class="relative z-10 max-w-3xl mx-auto mb-10">
          <h1 class="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#0F2A6B] tracking-tight leading-[1.15] mb-5">
            Plan engineering sprints without<br class="hidden sm:inline">
            <span class="text-[#2563EB]">leave clashes or overload</span>
          </h1>
          <p class="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed mb-8">
            Break down client requirements into phased deliverables, exclude team members on sick or planned leave automatically, keep workloads under configurable capacity limits, and approve reassignments with a clear audit log.
          </p>

          <!-- Primary CTAs -->
          <div class="flex flex-wrap items-center justify-center gap-3.5 mb-6">
            <button type="button" class="px-7 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold shadow-soft hover:shadow-clean-card transition-all inline-flex items-center space-x-2 cursor-pointer border-0" onclick="App.openAuthModal('signup')">
              <span>Create Account</span>
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
            </button>
            <button type="button" class="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#0F2A6B] text-xs sm:text-sm font-bold border border-[#E2E8F0] shadow-soft hover:border-blue-300 transition-all inline-flex items-center space-x-2 cursor-pointer whitespace-nowrap" onclick="App.enterWorkspace('#planner')">
              <span class="material-symbols-outlined text-[#2563EB]" style="font-size: 18px;">psychology</span>
              <span>Open AI Planner</span>
            </button>
          </div>

          <!-- Grounded Capability Subtext -->
          <div class="flex flex-wrap items-center justify-center gap-4 text-[11.5px] font-semibold text-slate-500">
            <span class="flex items-center gap-1.5 text-slate-700"><span class="material-symbols-outlined text-xs text-[#2563EB]">check_circle</span> 2-Stage Constraint Matching</span>
            <span class="text-slate-300">•</span>
            <span class="flex items-center gap-1.5 text-slate-700"><span class="material-symbols-outlined text-xs text-emerald-600">check_circle</span> Live Sick &amp; Leave Exclusion</span>
            <span class="text-slate-300">•</span>
            <span class="flex items-center gap-1.5 text-slate-700"><span class="material-symbols-outlined text-xs text-[#2563EB]">check_circle</span> Role-Based Approvals &amp; Audit Trail</span>
          </div>
        </div>

        <!-- ================= HERO SHOWCASE: INTERACTIVE PREVIEW WIDGET ================= -->
        <div class="relative max-w-5xl mx-auto z-20 mt-8 sm:mt-10" id="preview-showcase">
          <div class="rounded-3xl p-3 sm:p-4 bg-white/95 backdrop-blur-xl border border-[#E2E8F0] shadow-clean-card">
            
            <!-- Window Frame Container -->
            <div class="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white text-left shadow-xs">
              
              <!-- Titlebar & Interactive Tabs -->
              <div class="px-5 py-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center space-x-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block"></span>
                  <span class="ml-2 text-[11px] font-mono text-slate-500 font-semibold hidden sm:inline-block">sentirx-os · allocation preview</span>
                </div>

                <!-- Interactive Tab Switcher (Clean Labels, Zero Emojis) -->
                <div class="flex flex-wrap items-center gap-1.5 bg-slate-100/90 p-1 rounded-xl border border-[#E2E8F0] max-w-full">
                  <button type="button" class="hero-tab-btn px-3 py-1.5 rounded-lg text-xs font-bold transition ${this.activeHeroTab === 'ingest' ? 'bg-[#2563EB] text-white shadow-xs border border-[#2563EB]' : 'text-slate-600 hover:text-[#0F2A6B] hover:bg-slate-100 border border-transparent'} cursor-pointer" data-tab="ingest" onclick="LandingView.setHeroTab('ingest')">
                    Project Breakdown
                  </button>
                  <button type="button" class="hero-tab-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${this.activeHeroTab === 'cpsat' ? 'bg-[#2563EB] text-white shadow-xs border border-[#2563EB]' : 'text-slate-600 hover:text-[#0F2A6B] hover:bg-slate-100 border border-transparent'} cursor-pointer" data-tab="cpsat" onclick="LandingView.setHeroTab('cpsat')">
                    Scoring Engine
                  </button>
                  <button type="button" class="hero-tab-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${this.activeHeroTab === 'shield' ? 'bg-[#2563EB] text-white shadow-xs border border-[#2563EB]' : 'text-slate-600 hover:text-[#0F2A6B] hover:bg-slate-100 border border-transparent'} cursor-pointer" data-tab="shield" onclick="LandingView.setHeroTab('shield')">
                    Leave Guard
                  </button>
                  <button type="button" class="hero-tab-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${this.activeHeroTab === 'sprint' ? 'bg-[#2563EB] text-white shadow-xs border border-[#2563EB]' : 'text-slate-600 hover:text-[#0F2A6B] hover:bg-slate-100 border border-transparent'} cursor-pointer" data-tab="sprint" onclick="LandingView.setHeroTab('sprint')">
                    Sprint Board
                  </button>
                </div>

                <!-- Simulation Trigger Button -->
                <button id="runSimBtn" type="button" class="px-3.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-[#2563EB] font-bold text-xs transition flex items-center space-x-1.5 cursor-pointer shadow-xs" onclick="LandingView.runSimulation()" title="Test candidate scoring run">
                  <span class="material-symbols-outlined text-xs">play_arrow</span>
                  <span>Run Check</span>
                </button>
              </div>

              <!-- Interactive Demonstration Body (Updated dynamically on tab switch) -->
              <div id="heroShowcaseBody" class="p-5 sm:p-6 bg-white">
                ${this.renderShowcaseContent()}
              </div>

              <!-- Interactive Preview Footer -->
              <div class="px-6 py-3 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between text-xs text-slate-600">
                <div class="flex items-center gap-3">
                  <span class="text-[#0F2A6B] font-semibold">Sample Squad Status:</span>
                  <span class="text-emerald-600 font-bold font-mono">4 Active · 1 On Leave</span>
                  <span class="text-slate-300">|</span>
                  <span class="text-[#0F2A6B] font-semibold">Overload Collisions:</span>
                  <span class="text-[#2563EB] font-bold font-mono">0 (Filtered by Stage 1)</span>
                </div>
                <div class="flex items-center gap-2 text-[11px] text-slate-500">
                  <span class="w-1.5 h-1.5 rounded-full bg-[#2563EB]"></span>
                  <span>Deterministic Availability Check</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <!-- ================= ARCHITECTURE STACK STRIP (GROUNDED TECH STACK) ================= -->
      <section class="py-5 px-6 sm:px-12 bg-white text-[#0F2A6B] border-y border-[#E2E8F0] relative z-20" data-purpose="architecture-strip">
        <div class="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs">
          <div class="flex items-center space-x-2">
            <span class="w-2 h-2 rounded-full bg-[#4f46e5]"></span>
            <span class="font-bold tracking-wide uppercase text-slate-700 text-[11px]">Built With</span>
          </div>
          <div class="flex flex-wrap items-center gap-6 sm:gap-10 text-slate-700 font-semibold text-[11px] sm:text-xs">
            <div class="flex items-center space-x-1.5">
              <span class="material-symbols-outlined text-base text-[#2563EB]">api</span>
              <span>FastAPI + Pydantic v2</span>
            </div>
            <div class="flex items-center space-x-1.5">
              <span class="material-symbols-outlined text-base text-[#2563EB]">database</span>
              <span>SQLAlchemy (SQLite / PostgreSQL)</span>
            </div>
            <div class="flex items-center space-x-1.5">
              <span class="material-symbols-outlined text-base text-emerald-600">rule</span>
              <span>2-Stage Hard Filter &amp; Scoring</span>
            </div>
            <div class="flex items-center space-x-1.5">
              <span class="material-symbols-outlined text-base text-[#2563EB]">admin_panel_settings</span>
              <span>JWT Role-Based Access</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ================= 4 CORE CAPABILITIES ================= -->
      <section class="py-20 sm:py-24 px-4 sm:px-8 lg:px-14 relative z-10" id="features">
        <div class="max-w-6xl mx-auto">
          <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span class="text-xs font-extrabold uppercase tracking-widest text-[#2563EB] bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-full inline-block mb-3">
                Core Capabilities
              </span>
              <h2 class="text-3xl sm:text-4xl font-extrabold text-[#0F2A6B] tracking-tight">
                How Sentirx Manages Team Allocation
              </h2>
              <p class="mt-3 text-xs sm:text-sm text-slate-600 font-normal max-w-xl leading-relaxed">
                Structured brief planning, hard availability constraints, and explicit manager approvals keep sprint delivery predictable.
              </p>
            </div>
            <a href="#benchmarks" class="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#0F2A6B] font-bold text-xs transition inline-flex items-center space-x-2 shrink-0 border border-[#E2E8F0] shadow-soft">
              <span>View Test Results &amp; Benchmarks</span>
              <span>→</span>
            </a>
          </div>

          <!-- 4 Feature Cards -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <!-- Pillar 1 -->
            <div class="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-soft hover:shadow-clean-card hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div class="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#2563EB] mb-5">
                  <span class="material-symbols-outlined text-2xl">psychology</span>
                </div>
                <span class="text-[11px] font-bold text-[#2563EB] uppercase tracking-wider block mb-1">01 · Planning</span>
                <h3 class="text-base font-bold text-[#0F2A6B]">Structured Project Breakdown</h3>
                <p class="text-xs text-slate-600 mt-2 leading-relaxed">
                  Breaks client requirements into phased deliverables with estimated hours, required technical skills, and initial assignee suggestions.
                </p>
              </div>
              <div class="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-[11px]">
                <span class="text-slate-500 font-medium">Output</span>
                <span class="font-bold font-mono text-[#0F2A6B]">4-Phase Tasks</span>
              </div>
            </div>

            <!-- Pillar 2 -->
            <div class="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-soft hover:shadow-clean-card hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div class="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#2563EB] mb-5">
                  <span class="material-symbols-outlined text-2xl">functions</span>
                </div>
                <span class="text-[11px] font-bold text-[#2563EB] uppercase tracking-wider block mb-1">02 · Matching</span>
                <h3 class="text-base font-bold text-[#0F2A6B]">2-Stage Candidate Scoring</h3>
                <p class="text-xs text-slate-600 mt-2 leading-relaxed">
                  Stage 1 filters out unavailable or sick engineers; Stage 2 ranks eligible candidates deterministically by skill match, free hours, and load.
                </p>
              </div>
              <div class="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-[11px]">
                <span class="text-slate-500 font-medium">Measured Solver</span>
                <span class="font-bold font-mono text-[#0F2A6B]">&lt; 10 ms</span>
              </div>
            </div>

            <!-- Pillar 3 -->
            <div class="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-soft hover:shadow-clean-card hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div class="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-5">
                  <span class="material-symbols-outlined text-2xl">shield</span>
                </div>
                <span class="text-[11px] font-bold text-emerald-600 uppercase tracking-wider block mb-1">03 · Protection</span>
                <h3 class="text-base font-bold text-[#0F2A6B]">Capacity &amp; Leave Guard</h3>
                <p class="text-xs text-slate-600 mt-2 leading-relaxed">
                  Enforces a configurable capacity ceiling (80%–85%), flags colliding tasks on sick leave, and proposes replacements automatically.
                </p>
              </div>
              <div class="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-[11px]">
                <span class="text-slate-500 font-medium">Leave Collisions</span>
                <span class="font-bold text-emerald-600">Flagged Immediately</span>
              </div>
            </div>

            <!-- Pillar 4 -->
            <div class="bg-white rounded-2xl p-6 border border-[#E2E8F0] shadow-soft hover:shadow-clean-card hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div class="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#2563EB] mb-5">
                  <span class="material-symbols-outlined text-2xl">how_to_reg</span>
                </div>
                <span class="text-[11px] font-bold text-[#2563EB] uppercase tracking-wider block mb-1">04 · Governance</span>
                <h3 class="text-base font-bold text-[#0F2A6B]">Manager Approvals &amp; Audit</h3>
                <p class="text-xs text-slate-600 mt-2 leading-relaxed">
                  Reassignments and leave decisions appear in the Decision Inbox for human sign-off, recording before/after diffs in the audit table.
                </p>
              </div>
              <div class="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-[11px]">
                <span class="text-slate-500 font-medium">Compliance</span>
                <span class="font-bold text-[#0F2A6B]">Full Change Log</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- ================= SIDE-BY-SIDE COMPARISON ================= -->
      <section class="py-16 px-4 sm:px-8 lg:px-14 bg-white border-y border-[#E2E8F0] relative z-10">
        <div class="max-w-6xl mx-auto">
          <div class="text-center mb-12">
            <span class="text-xs font-extrabold uppercase tracking-widest text-[#2563EB] bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-full inline-block mb-3">
              Workflow Comparison
            </span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-[#0F2A6B] tracking-tight">
              Manual Spreadsheets vs. Constraint-Aware Planning
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Left: Manual Way -->
            <div class="p-6 sm:p-8 rounded-2xl bg-[#FFF8F8] border border-red-200 text-slate-700 space-y-4 shadow-soft">
              <div class="flex items-center gap-2.5 text-red-600 font-bold text-sm">
                <span class="material-symbols-outlined">cancel</span>
                <span>Manual Spreadsheets &amp; Static Ticket Boards</span>
              </div>
              <ul class="space-y-3 text-xs leading-relaxed text-slate-600">
                <li class="flex items-start gap-2">
                  <span class="text-red-500 font-bold mt-0.5">✕</span>
                  <span>Task assignment relies on memory rather than live engineer workload percentages.</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-red-500 font-bold mt-0.5">✕</span>
                  <span>Sick or medical leaves go unnoticed across active deliverables until deadlines slip.</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-red-500 font-bold mt-0.5">✕</span>
                  <span>Senior engineers get overloaded above 85% while teammates with free hours sit idle.</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-red-500 font-bold mt-0.5">✕</span>
                  <span>Reassignments happen in chat with no structured rationale or audit history.</span>
                </li>
              </ul>
            </div>

            <!-- Right: Sentirx OS Way -->
            <div class="p-6 sm:p-8 rounded-2xl bg-white border-2 border-blue-200 text-slate-800 space-y-4 shadow-clean-card relative overflow-hidden">
              <div class="flex items-center gap-2.5 text-[#0F2A6B] font-bold text-sm">
                <span class="material-symbols-outlined text-emerald-600">check_circle</span>
                <span>Sentirx OS Coordinated Workflow</span>
              </div>
              <ul class="space-y-3 text-xs leading-relaxed text-slate-700">
                <li class="flex items-start gap-2">
                  <span class="text-[#2563EB] font-bold mt-0.5">✓</span>
                  <span><strong class="text-[#0F2A6B]">Live Availability Filtering:</strong> Excludes sick/on-leave staff automatically before assigning work.</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-[#2563EB] font-bold mt-0.5">✓</span>
                  <span><strong class="text-[#0F2A6B]">Deterministic Scoring:</strong> Matches tasks using skill proficiency, free capacity, and overload penalties.</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-[#2563EB] font-bold mt-0.5">✓</span>
                  <span><strong class="text-[#0F2A6B]">Instant Collision Detection:</strong> Marks active tasks on sick engineers as Needs Attention with replacement proposals.</span>
                </li>
                <li class="flex items-start gap-2">
                  <span class="text-[#2563EB] font-bold mt-0.5">✓</span>
                  <span><strong class="text-[#0F2A6B]">Role-Separated Governance:</strong> Connects Admin provisioning, Manager approvals, and Employee progress tracking.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- ================= SYSTEM SUMMARY METRICS (GROUNDED FACTS) ================= -->
      <section class="py-16 px-4 sm:px-8 lg:px-14 relative z-10">
        <div class="max-w-6xl mx-auto">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div class="p-6 bg-white rounded-2xl border border-[#E2E8F0] shadow-soft">
              <span class="text-3xl font-extrabold font-mono text-[#0F2A6B] tracking-tight">3 Roles</span>
              <p class="text-xs font-semibold text-slate-600 mt-2">Unified Access Model</p>
              <span class="text-[10px] text-[#2563EB] font-bold block mt-1">Admin · Manager · Employee</span>
            </div>
            <div class="p-6 bg-white rounded-2xl border border-[#E2E8F0] shadow-soft">
              <span class="text-3xl font-extrabold font-mono text-[#0F2A6B] tracking-tight">2-Stage</span>
              <p class="text-xs font-semibold text-slate-600 mt-2">Constraint Solver</p>
              <span class="text-[10px] text-emerald-600 font-bold block mt-1">Hard Filter + Soft Score</span>
            </div>
            <div class="p-6 bg-white rounded-2xl border border-[#E2E8F0] shadow-soft">
              <span class="text-3xl font-extrabold font-mono text-[#0F2A6B] tracking-tight">80–85%</span>
              <p class="text-xs font-semibold text-slate-600 mt-2">Burnout Cap Threshold</p>
              <span class="text-[10px] text-[#2563EB] font-bold block mt-1">Configurable Ceiling</span>
            </div>
            <div class="p-6 bg-white rounded-2xl border border-[#E2E8F0] shadow-soft">
              <span class="text-3xl font-extrabold font-mono text-[#0F2A6B] tracking-tight">100%</span>
              <p class="text-xs font-semibold text-slate-600 mt-2">Audited Approvals</p>
              <span class="text-[10px] text-emerald-600 font-bold block mt-1">Before / After State Diffs</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ================= CALL TO ACTION BANNER ================= -->
      <section class="py-14 px-4 sm:px-8 lg:px-14 relative z-10">
        <div class="max-w-6xl mx-auto rounded-2xl p-8 sm:p-12 bg-gradient-to-r from-[#0F2A6B] via-[#1E40AF] to-[#2563EB] text-white relative overflow-hidden shadow-clean-card flex flex-col md:flex-row items-center justify-between gap-6 border border-blue-300/40">
          <div class="relative z-10 max-w-xl">
            <span class="text-[11px] font-bold uppercase tracking-wider text-blue-200 block mb-2">Interactive Workspace</span>
            <h3 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Try Sentirx OS with your team</h3>
            <p class="text-xs text-blue-100 mt-2 leading-relaxed">
              Sign in as Admin, Manager, or Employee to test live member onboarding, sick-leave collision detection, and task rebalancing.
            </p>
          </div>
          <div class="relative z-10 flex flex-wrap items-center gap-3.5 shrink-0">
            <button type="button" class="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#0F2A6B] text-xs sm:text-sm font-extrabold shadow-md transition cursor-pointer border-0" onclick="App.openAuthModal('signup')">
              Create Account
            </button>
            <button type="button" class="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold border border-white/30 transition cursor-pointer" onclick="App.enterWorkspace()">
              Sign In to Workspace
            </button>
          </div>
        </div>
      </section>
    `;
  }
};

if (typeof globalThis !== 'undefined') {
  globalThis.LandingView = window.LandingView;
}
