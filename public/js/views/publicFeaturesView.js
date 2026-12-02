// View: Dedicated Features & Capabilities Showcase

window.PublicFeaturesView = {
  activeCategory: 'all',

  filterCategory(category) {
    this.activeCategory = category;
    document.querySelectorAll('.feature-card-item').forEach(card => {
      const cardCat = card.getAttribute('data-category');
      if (category === 'all' || cardCat === category) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });

    document.querySelectorAll('.cat-pill-btn').forEach(btn => {
      if (btn.getAttribute('data-cat') === category) {
        btn.classList.add('bg-indigo-600', 'text-white');
        btn.classList.remove('bg-white', 'text-slate-700');
      } else {
        btn.classList.remove('bg-indigo-600', 'text-white');
        btn.classList.add('bg-white', 'text-slate-700');
      }
    });
  },

  render(state) {
    return `
      <div class="py-12 px-4 sm:px-8 lg:px-14">
        <!-- Page Header -->
        <div class="max-w-4xl mx-auto text-center mb-12">
          <span class="text-xs font-extrabold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-200/60 px-3.5 py-1.5 rounded-full inline-block mb-4">
            Enterprise Feature Suite
          </span>
          <h1 class="text-4xl sm:text-5xl font-extrabold text-[#0F2A6B] tracking-tight leading-tight">
            Advanced Capabilities Designed<br>
            <span class="bg-gradient-to-r from-[#0F2A6B] via-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent">
              For Scale, Velocity & Zero Crunch
            </span>
          </h1>
          <p class="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Every layer of Sentirx OS is built to free senior engineers from administrative drag while providing engineering executives complete operational clarity.
          </p>

          <!-- Category Filter Pills -->
          <div class="mt-8 flex flex-wrap items-center justify-center gap-2">
            <button class="cat-pill-btn px-4 py-2 rounded-full text-xs font-bold transition shadow-sm border border-slate-200 bg-indigo-600 text-white" data-cat="all" onclick="PublicFeaturesView.filterCategory('all')">
              All Features
            </button>
            <button class="cat-pill-btn px-4 py-2 rounded-full text-xs font-bold transition shadow-sm border border-slate-200 bg-white text-slate-700 hover:border-indigo-300" data-cat="orchestration" onclick="PublicFeaturesView.filterCategory('orchestration')">
              Task Orchestration
            </button>
            <button class="cat-pill-btn px-4 py-2 rounded-full text-xs font-bold transition shadow-sm border border-slate-200 bg-white text-slate-700 hover:border-indigo-300" data-cat="workflows" onclick="PublicFeaturesView.filterCategory('workflows')">
              Automated Workflows
            </button>
            <button class="cat-pill-btn px-4 py-2 rounded-full text-xs font-bold transition shadow-sm border border-slate-200 bg-white text-slate-700 hover:border-indigo-300" data-cat="telemetry" onclick="PublicFeaturesView.filterCategory('telemetry')">
              Telemetry & Velocity
            </button>
            <button class="cat-pill-btn px-4 py-2 rounded-full text-xs font-bold transition shadow-sm border border-slate-200 bg-white text-slate-700 hover:border-indigo-300" data-cat="collaboration" onclick="PublicFeaturesView.filterCategory('collaboration')">
              Collaboration & Files
            </button>
          </div>
        </div>

        <!-- In-Depth Bento Feature Cards Grid -->
        <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          <!-- CARD 1: Smart Task Organization -->
          <div class="feature-card-item bg-[#f8faff] rounded-3xl p-6 border border-slate-200/80 shadow-card-glass hover:shadow-xl hover:border-indigo-300 transition-all flex flex-col justify-between" data-category="orchestration">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">Orchestration</span>
                <span class="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-2">Smart Task Organization</h3>
              <p class="text-xs text-slate-500 leading-relaxed mb-4">
                Dynamic Kanban boards, multi-sprint backlogs, and milestone burnups. Tasks automatically inherit technical dependency tags and required skill proficiencies.
              </p>
              
              <!-- Interactive Mini Widget -->
              <div class="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-2.5">
                <div class="flex justify-between items-center text-xs font-bold text-slate-800">
                  <span>Sprint #14 Backlog</span>
                  <span class="text-indigo-600 font-mono">105 Tasks</span>
                </div>
                <div class="w-full h-2 rounded-full bg-slate-100 flex overflow-hidden">
                  <div class="h-full bg-indigo-600 w-1/3"></div>
                  <div class="h-full bg-emerald-500 w-1/4"></div>
                  <div class="h-full bg-amber-400 w-1/5"></div>
                  <div class="h-full bg-slate-300 flex-1"></div>
                </div>
                <div class="grid grid-cols-3 text-[10px] text-slate-500 pt-1 text-center font-medium">
                  <div><span class="w-2 h-2 rounded-full bg-indigo-600 inline-block mr-1"></span> 35 In Dev</div>
                  <div><span class="w-2 h-2 rounded-full bg-emerald-500 inline-block mr-1"></span> 26 Review</div>
                  <div><span class="w-2 h-2 rounded-full bg-slate-300 inline-block mr-1"></span> 44 To Do</div>
                </div>
              </div>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400">
              <span>Tags: GraphQL, Postgres, Kafka</span>
              <span class="font-bold text-indigo-600 cursor-pointer" onclick="SentirxStore.exploreWorkspace('Manager')">Open Board →</span>
            </div>
          </div>

          <!-- CARD 2: Automated Workflows -->
          <div class="feature-card-item bg-[#f8faff] rounded-3xl p-6 border border-slate-200/80 shadow-card-glass hover:shadow-xl hover:border-blue-300 transition-all flex flex-col justify-between" data-category="workflows">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100">Automation</span>
                <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">4ms Latency</span>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-2">Automated Workflows & Triggers</h3>
              <p class="text-xs text-slate-500 leading-relaxed mb-4">
                Build no-code automation rules that trigger on Git pull requests, engineer workload threshold breaches, or urgent production bug alerts.
              </p>
              
              <!-- Interactive Trigger Preview -->
              <div class="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-2">
                <div class="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>Active Rule #08</span>
                  <span class="text-emerald-600 text-[10px] flex items-center"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse"></span> Armed</span>
                </div>
                <div class="p-2 rounded-xl bg-slate-50 border border-slate-200 text-[11px] font-mono text-slate-700">
                  IF (Load &gt; 85% AND Leave &lt; 3d)<br>
                  THEN Reassign to Optimal Squad Lead
                </div>
                <button class="w-full py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[10px] transition" onclick="SentirxStore.showToast('Trigger rule tested: Passed in 3ms')">
                  Test Trigger Condition
                </button>
              </div>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400">
              <span>Webhook Delivery</span>
              <span class="font-bold text-emerald-600">Zero Failures</span>
            </div>
          </div>

          <!-- CARD 3: Real-Time Velocity & Burnup -->
          <div class="feature-card-item bg-[#f8faff] rounded-3xl p-6 border border-slate-200/80 shadow-card-glass hover:shadow-xl hover:border-emerald-300 transition-all flex flex-col justify-between" data-category="telemetry">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">Telemetry</span>
                <span class="text-[10px] font-bold text-emerald-600">Live Sync</span>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-2">Real-Time Velocity Tracking</h3>
              <p class="text-xs text-slate-500 leading-relaxed mb-4">
                Watch sprint velocity evolve in real time. Direct commit analysis correlates PR size, code review cycles, and release readiness with zero manual estimation lag.
              </p>
              
              <!-- Frosted Telemetry Widget -->
              <div class="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-slate-900">Sprint 14 Velocity</span>
                  <span class="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">+18% Ahead</span>
                </div>
                <div class="h-20 bg-gradient-to-t from-indigo-50 to-transparent rounded-xl flex items-end justify-between px-3 pb-2 border border-slate-100">
                  <div class="w-4 bg-indigo-300 rounded-t h-8" title="Day 1: 30 pts"></div>
                  <div class="w-4 bg-indigo-400 rounded-t h-12" title="Day 2: 45 pts"></div>
                  <div class="w-4 bg-indigo-500 rounded-t h-14" title="Day 3: 55 pts"></div>
                  <div class="w-4 bg-indigo-600 rounded-t h-16" title="Day 4: 70 pts"></div>
                  <div class="w-4 bg-emerald-500 rounded-t h-18" title="Day 5: 88 pts"></div>
                </div>
                <div class="flex justify-between text-[10px] text-slate-400">
                  <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Today (88 PTS)</span>
                </div>
              </div>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400">
              <span>Confidence Interval</span>
              <span class="font-bold text-emerald-600">99.1% High</span>
            </div>
          </div>

          <!-- CARD 4: File & Comment Management -->
          <div class="feature-card-item bg-[#f8faff] rounded-3xl p-6 border border-slate-200/80 shadow-card-glass hover:shadow-xl hover:border-cyan-300 transition-all flex flex-col justify-between" data-category="collaboration">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-50 text-cyan-700 border border-cyan-100">Collaboration</span>
                <span class="text-[10px] font-bold text-slate-400">E2E Encrypted</span>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-2">Squad Messages & Cloud Files</h3>
              <p class="text-xs text-slate-500 leading-relaxed mb-4">
                Consolidate technical discussions right where code is delivered. Embedded schema files, PR review threads, and direct AWS S3 attachments.
              </p>
              
              <!-- Message Stream Widget -->
              <div class="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-sm space-y-2.5 text-xs">
                <div class="flex items-start space-x-2">
                  <div class="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-[9px] shrink-0">ER</div>
                  <div>
                    <span class="font-bold text-slate-800 text-[11px]">Elena Rostova:</span>
                    <p class="text-[11px] text-slate-500">"PRD approved! GraphQL schema uploaded to S3."</p>
                  </div>
                </div>
                <div class="flex items-start space-x-2">
                  <div class="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-[9px] shrink-0">MV</div>
                  <div>
                    <span class="font-bold text-slate-800 text-[11px]">Marcus Vance:</span>
                    <p class="text-[11px] text-slate-500">"CI runner pipeline green. Zero conflicts."</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400">
              <span>Cloud Storage</span>
              <span class="font-bold text-indigo-600 cursor-pointer" onclick="SentirxStore.showToast('24 Files linked via AWS S3')">24 S3 Files Attached</span>
            </div>
          </div>

          <!-- CARD 5: Project Overview & Global Health -->
          <div class="feature-card-item bg-[#f8faff] rounded-3xl p-6 border border-slate-200/80 shadow-card-glass hover:shadow-xl hover:border-violet-300 transition-all flex flex-col justify-between" data-category="orchestration">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-violet-50 text-violet-700 border border-violet-100">Global Overview</span>
                <span class="text-[10px] font-bold text-indigo-600">Multi-Project</span>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-2">Cross-Squad Health Matrix</h3>
              <p class="text-xs text-slate-500 leading-relaxed mb-4">
                Executive high-level visibility across all active client initiatives, squad allocations, deadline burnups, and billing milestones.
              </p>
              
              <!-- Project Rows Widget -->
              <div class="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-sm space-y-2.5 text-xs">
                <div class="flex justify-between items-center pb-1 border-b border-slate-100">
                  <div>
                    <span class="font-bold text-slate-800 text-[11px] block">FinTech Support Core</span>
                    <span class="text-[10px] text-emerald-600 font-semibold">● 94% on track</span>
                  </div>
                  <div class="flex -space-x-1.5">
                    <span class="w-5 h-5 rounded-full bg-indigo-500 text-white text-[8px] flex items-center justify-center font-bold">AR</span>
                    <span class="w-5 h-5 rounded-full bg-pink-500 text-white text-[8px] flex items-center justify-center font-bold">PN</span>
                  </div>
                </div>
                <div class="flex justify-between items-center">
                  <div>
                    <span class="font-bold text-slate-800 text-[11px] block">Cortex iOS App Engine</span>
                    <span class="text-[10px] text-indigo-600 font-semibold">● Deploying Staging</span>
                  </div>
                  <div class="flex -space-x-1.5">
                    <span class="w-5 h-5 rounded-full bg-emerald-500 text-white text-[8px] flex items-center justify-center font-bold">VM</span>
                    <span class="w-5 h-5 rounded-full bg-blue-500 text-white text-[8px] flex items-center justify-center font-bold">AD</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400">
              <span>Active Sprints</span>
              <span class="font-bold text-slate-800">4 Parallel Sprints</span>
            </div>
          </div>

          <!-- CARD 6: Enterprise Integrations -->
          <div class="feature-card-item bg-[#f8faff] rounded-3xl p-6 border border-slate-200/80 shadow-card-glass hover:shadow-xl hover:border-indigo-300 transition-all flex flex-col justify-between" data-category="workflows">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">Ecosystem</span>
                <span class="text-[10px] font-bold text-emerald-600">Native APIs</span>
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-2">Native Developer Tool Integrations</h3>
              <p class="text-xs text-slate-500 leading-relaxed mb-4">
                Plug and play into your existing tech stack without changing workflows. Connect GitHub, Linear, Jira, Supabase, and Stripe in seconds.
              </p>
              
              <!-- Integration Badges -->
              <div class="grid grid-cols-2 gap-2 text-xs">
                <div class="p-2 rounded-xl bg-white border border-slate-200 flex items-center space-x-2">
                  <span class="font-extrabold text-slate-900">🐙 GitHub</span>
                  <span class="text-[10px] text-emerald-600 ml-auto">✓ Sync</span>
                </div>
                <div class="p-2 rounded-xl bg-white border border-slate-200 flex items-center space-x-2">
                  <span class="font-extrabold text-slate-900">⚡ Linear</span>
                  <span class="text-[10px] text-emerald-600 ml-auto">✓ Sync</span>
                </div>
                <div class="p-2 rounded-xl bg-white border border-slate-200 flex items-center space-x-2">
                  <span class="font-extrabold text-emerald-600">⚡ Supabase</span>
                  <span class="text-[10px] text-emerald-600 ml-auto">✓ Sync</span>
                </div>
                <div class="p-2 rounded-xl bg-white border border-slate-200 flex items-center space-x-2">
                  <span class="font-extrabold text-blue-600">💳 Stripe</span>
                  <span class="text-[10px] text-emerald-600 ml-auto">✓ Sync</span>
                </div>
              </div>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400">
              <span>Authentication</span>
              <span class="font-bold text-indigo-600">OAuth 2.0 & SAML SSO</span>
            </div>
          </div>
        </div>

        <!-- Banner to Live Workspace -->
        <div class="max-w-5xl mx-auto rounded-3xl bg-blue-50 border border-blue-200 p-8 text-center shadow-soft">
          <h3 class="text-xl sm:text-2xl font-extrabold text-[#0F2A6B]">Want to test these features live in production?</h3>
          <p class="text-xs sm:text-sm text-slate-600 mt-2 max-w-lg mx-auto">
            Experience Sentirx OS in interactive demo mode. Switch between Engineering Manager and Senior Developer views with 1 click.
          </p>
          <div class="mt-6 flex flex-wrap justify-center gap-3">
            <button class="px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold shadow-xs transition cursor-pointer" onclick="App.enterWorkspace('#home')">
              Sign In & Open Manager Dashboard
            </button>
            <button class="px-6 py-3 rounded-full bg-white hover:bg-slate-50 text-[#0F2A6B] text-xs font-bold border border-[#E2E8F0] shadow-soft transition cursor-pointer" onclick="App.enterWorkspace('#tasks')">
              Sign In & Open Developer Workspace
            </button>
          </div>
        </div>
      </div>
    `;
  }
};
