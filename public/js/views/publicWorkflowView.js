// View: Dedicated Workflow & 3 Easy Steps

window.PublicWorkflowView = {
  currentStep: 1,

  stepData: {
    1: {
      step: "01",
      badge: "Ingestion & Synthesis",
      title: "Simple And Fast Setup",
      desc: "Sales and squad teams powered by AI for top-notch decision-making from instant PRDs or unstructured specs.",
      details: [
        "Upload raw customer interview transcripts, messy Slack threads, or rough PRDs",
        "Autonomous Multi-Agent synthesis outputs structured user stories and edge cases in 90 seconds",
        "Acceptance criteria auto-tagged and assigned complexity story points automatically"
      ],
      boardView: `
        <div class="space-y-3">
          <div class="flex items-center justify-between pb-2 border-b border-slate-200">
            <span class="text-xs font-bold text-slate-800">Phase 1: Ingestion Pipeline</span>
            <span class="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">90s Synthesis</span>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700">
            &gt; Ingesting: "Customer payments webhook brief.txt"<br>
            &gt; Extracted 4 Modules (Auth, Webhook, DB, Ledger)<br>
            &gt; Complexity: 45 Hours / 18 Story Points<br>
            &gt; Acceptance Criteria: 12 tests defined
          </div>
          <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-center space-x-2">
            <span>✓</span><span>PRD v1.0 compiled and validated for sprint kickoff</span>
          </div>
        </div>
      `
    },
    2: {
      step: "02",
      badge: "Algorithmic Pairing",
      title: "Work Together Effortlessly",
      desc: "Auto-pair dedicated senior architects and engineers based on verified tech stack synergy and sprint velocity.",
      details: [
        "Google OR-Tools CP-SAT solver evaluates 10+ variables (framework fluency, PR throughput, leave calendar)",
        "Zero double-booking: Automatically routes tasks away from engineers with &gt; 85% load or upcoming leave",
        "Senior architects paired directly with product squads with clear technical ownership"
      ],
      boardView: `
        <div class="space-y-3">
          <div class="flex items-center justify-between pb-2 border-b border-slate-200">
            <span class="text-xs font-bold text-slate-800">Phase 2: CP-SAT Matching Engine</span>
            <span class="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">14ms Solve Time</span>
          </div>
          <div class="space-y-2">
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
              <span class="font-bold text-slate-800">Lead Architect: Elena Rostova</span>
              <span class="text-[10px] font-bold text-indigo-600">99.2% Tech Synergy</span>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
              <span class="font-bold text-slate-800">Backend Lead: Priya Nair</span>
              <span class="text-[10px] font-bold text-emerald-600">Optimal 60% Capacity</span>
            </div>
          </div>
          <div class="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-800 font-semibold flex items-center space-x-2">
            <span>✓</span><span>Collision Guard verified: 0 double-bookings</span>
          </div>
        </div>
      `
    },
    3: {
      step: "03",
      badge: "Real-time Telemetry",
      title: "Monitor Your Progress & Zero Crunch",
      desc: "Zero crunch, automated invoice logs, real-time risk alerts, and continuous managerial ratification.",
      details: [
        "Live velocity telemetry tracks PR review cycles, build pipelines, and milestone burnup",
        "Predictive risk radar warns of merge bottlenecks 96 hours before deadlines slip",
        "Manager ratification connects approved Git PRs directly to verified Stripe invoices"
      ],
      boardView: `
        <div class="space-y-3">
          <div class="flex items-center justify-between pb-2 border-b border-slate-200">
            <span class="text-xs font-bold text-slate-800">Phase 3: Live Telemetry & Ledger</span>
            <span class="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Real-Time Sync</span>
          </div>
          <div class="p-3 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center justify-between text-xs">
            <div>
              <span class="font-bold text-slate-800 block">Sprint Velocity Burnup</span>
              <span class="text-[10px] text-slate-500">88 PTS completed of 105</span>
            </div>
            <span class="font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">+18% Ahead</span>
          </div>
          <div class="p-2.5 rounded-xl bg-purple-50 border border-purple-200 text-xs text-purple-900 font-semibold flex items-center justify-between">
            <span>Stripe Ledger Invoiced</span>
            <span class="font-mono text-[11px] font-bold">100% Ratified</span>
          </div>
        </div>
      `
    }
  },

  setStep(stepNum) {
    this.currentStep = stepNum;
    const data = this.stepData[stepNum];
    if (!data) return;

    const boardContainer = document.getElementById('workflow-board-container');
    if (boardContainer) {
      boardContainer.innerHTML = data.boardView;
    }

    document.querySelectorAll('.step-card-pill').forEach(pill => {
      const pNum = parseInt(pill.getAttribute('data-step'), 10);
      if (pNum === stepNum) {
        pill.classList.add('border-indigo-600', 'bg-indigo-50/60');
        pill.classList.remove('border-slate-200/80', 'bg-[#f8f9fe]');
      } else {
        pill.classList.remove('border-indigo-600', 'bg-indigo-50/60');
        pill.classList.add('border-slate-200/80', 'bg-[#f8f9fe]');
      }
    });
  },

  render(state) {
    const defaultData = this.stepData[1];

    return `
      <div class="py-12 px-4 sm:px-8 lg:px-14">
        <!-- Page Header -->
        <div class="max-w-4xl mx-auto text-center mb-16">
          <span class="text-xs font-extrabold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-200/60 px-3.5 py-1.5 rounded-full inline-block mb-4">
            Autonomous Delivery Lifecycle
          </span>
          <h1 class="text-4xl sm:text-5xl font-extrabold text-[#0F2A6B] tracking-tight leading-tight">
            Get Started In Just 3 Easy Steps
          </h1>
          <p class="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            From raw, ambiguous ideas to verified, shipped software with zero managerial chaos. Click through each step to inspect the autonomous lifecycle.
          </p>
        </div>

        <!-- Split Layout Interactive Walkthrough -->
        <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-20">
          <!-- LEFT: Product UI Board Showcase -->
          <div class="lg:col-span-6 bg-[#f4f7fc] p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md relative overflow-hidden">
            <div class="absolute -top-10 -right-10 w-44 h-44 bg-indigo-200/40 rounded-full blur-3xl"></div>
            <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm relative z-10">
              <div class="flex items-center space-x-2 pb-4 border-b border-slate-100">
                <span class="w-3 h-3 rounded-full bg-red-400"></span>
                <span class="w-3 h-3 rounded-full bg-amber-400"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-400"></span>
                <span class="text-xs font-bold text-slate-600 ml-2 font-mono">Sentirx OS Sprint Simulator</span>
              </div>

              <!-- Dynamic Board Container -->
              <div id="workflow-board-container" class="mt-4">
                ${defaultData.boardView}
              </div>

              <!-- Static task card preview below -->
              <div class="mt-4 grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                <div class="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span class="text-[9px] font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded">In Review</span>
                  <p class="text-xs font-bold text-slate-800 mt-1">OAuth 2.0 Auth Sync</p>
                  <p class="text-[10px] text-slate-400 mt-0.5">Assigned: Alex Reed</p>
                </div>
                <div class="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100">
                  <span class="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">Ready to Ship</span>
                  <p class="text-xs font-bold text-slate-800 mt-1">Stripe Webhook Engine</p>
                  <p class="text-[10px] text-slate-400 mt-0.5">Lead: Priya Nair</p>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT: 3 Stepped Interactive Pills -->
          <div class="lg:col-span-6 flex flex-col space-y-4">
            <!-- Step 01 -->
            <div class="step-card-pill border-indigo-600 bg-indigo-50/60 rounded-2xl p-5 border shadow-sm transition-all cursor-pointer hover:shadow-md" data-step="1" onclick="PublicWorkflowView.setStep(1)">
              <div class="flex items-center space-x-3.5 mb-2">
                <div class="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-blue-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-sm">
                  01
                </div>
                <div>
                  <h4 class="text-sm font-bold text-slate-900">Simple And Fast Setup</h4>
                  <span class="text-[10px] font-bold text-indigo-600 uppercase">Intake & Synthesis</span>
                </div>
              </div>
              <p class="text-xs text-slate-500 pl-12 leading-relaxed">
                Sales and squad teams powered by AI for top-notch decision-making from instant PRDs or unstructured specs.
              </p>
            </div>

            <!-- Step 02 -->
            <div class="step-card-pill border-slate-200/80 bg-[#f8f9fe] rounded-2xl p-5 border shadow-sm transition-all cursor-pointer hover:shadow-md hover:border-indigo-300" data-step="2" onclick="PublicWorkflowView.setStep(2)">
              <div class="flex items-center space-x-3.5 mb-2">
                <div class="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-sm">
                  02
                </div>
                <div>
                  <h4 class="text-sm font-bold text-slate-900">Work Together Effortlessly</h4>
                  <span class="text-[10px] font-bold text-blue-600 uppercase">CP-SAT Squad Solver</span>
                </div>
              </div>
              <p class="text-xs text-slate-500 pl-12 leading-relaxed">
                Auto-pair dedicated senior architects and engineers based on verified tech stack synergy and sprint velocity.
              </p>
            </div>

            <!-- Step 03 -->
            <div class="step-card-pill border-slate-200/80 bg-[#f8f9fe] rounded-2xl p-5 border shadow-sm transition-all cursor-pointer hover:shadow-md hover:border-indigo-300" data-step="3" onclick="PublicWorkflowView.setStep(3)">
              <div class="flex items-center space-x-3.5 mb-2">
                <div class="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-600 to-indigo-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-sm">
                  03
                </div>
                <div>
                  <h4 class="text-sm font-bold text-slate-900">Monitor Your Progress & Zero Crunch</h4>
                  <span class="text-[10px] font-bold text-cyan-600 uppercase">Live Telemetry & Invoices</span>
                </div>
              </div>
              <p class="text-xs text-slate-500 pl-12 leading-relaxed">
                Zero crunch, automated invoice logs, real-time risk alerts, and continuous managerial ratification.
              </p>
            </div>
          </div>
        </div>

        <!-- CTA Banner -->
        <div class="max-w-5xl mx-auto rounded-3xl bg-slate-900 text-white p-8 sm:p-10 border border-slate-800 text-center">
          <h3 class="text-2xl font-extrabold">Ready to execute your first autonomous sprint?</h3>
          <p class="text-xs sm:text-sm text-slate-400 mt-2 max-w-lg mx-auto">
            Kick off in 2 minutes. Connect your GitHub or Jira repo and let Sentirx OS auto-structure your backlog.
          </p>
          <div class="mt-6 flex flex-wrap justify-center gap-3">
            <button class="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-bold text-xs shadow-md transition" onclick="App.openAuthModal('signup')">
              Get Started Free →
            </button>
            <button class="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/20 transition" onclick="App.enterWorkspace()">
              Sign In & Explore Workspace Demo
            </button>
          </div>
        </div>
      </div>
    `;
  }
};
