// View: Dedicated Why Choose & ROI Calculator

window.PublicWhyChooseView = {
  teamSize: 15,
  hourlyRate: 95,

  updateRoi() {
    const sizeInput = document.getElementById('roi-team-size');
    const rateInput = document.getElementById('roi-hourly-rate');
    
    if (sizeInput) this.teamSize = parseInt(sizeInput.value, 10);
    if (rateInput) this.hourlyRate = parseInt(rateInput.value, 10);

    const sizeValDisplay = document.getElementById('roi-size-display');
    const rateValDisplay = document.getElementById('roi-rate-display');
    if (sizeValDisplay) sizeValDisplay.textContent = `${this.teamSize} Engineers`;
    if (rateValDisplay) rateValDisplay.textContent = `$${this.hourlyRate}/hr`;

    // Calculations:
    // Avg engineer spends ~6 hrs/week on meetings, manual status chasing, timesheets, spec re-reading = ~24 hrs/month
    const monthlyHoursSaved = this.teamSize * 24;
    const annualSavings = monthlyHoursSaved * this.hourlyRate * 12;
    const velocityMultiplier = Math.min(2.5, (1 + (this.teamSize * 0.02) + 0.2)).toFixed(1);

    const hoursEl = document.getElementById('roi-monthly-hours');
    const annualEl = document.getElementById('roi-annual-dollars');
    const velocityEl = document.getElementById('roi-velocity-boost');

    if (hoursEl) hoursEl.textContent = `${monthlyHoursSaved.toLocaleString()} hrs`;
    if (annualEl) annualEl.textContent = `$${annualSavings.toLocaleString()}`;
    if (velocityEl) velocityEl.textContent = `+${Math.round((velocityMultiplier - 1) * 100)}% Throughput`;
  },

  render(state) {
    const defaultMonthlyHours = this.teamSize * 24;
    const defaultAnnualSavings = defaultMonthlyHours * this.hourlyRate * 12;

    return `
      <div class="py-12 px-4 sm:px-8 lg:px-14">
        <!-- Page Header -->
        <div class="max-w-4xl mx-auto text-center mb-16">
          <span class="text-xs font-extrabold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-200/60 px-3.5 py-1.5 rounded-full inline-block mb-4">
            Proven Business & Technical Impact
          </span>
          <h1 class="text-4xl sm:text-5xl font-extrabold text-[#0F2A6B] tracking-tight leading-tight">
            Why High-Velocity Teams<br>
            <span class="bg-gradient-to-r from-[#0F2A6B] via-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent">
              Choose Sentirx OS Over Legacy PM Tools
            </span>
          </h1>
          <p class="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Eliminate standup fatigue, manual timesheet guesswork, and painful sprint crunch with autonomous intelligence engineered specifically for software organizations.
          </p>
        </div>

        <!-- 4 Core Pillars Grid -->
        <div class="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card-glass hover:shadow-xl transition-all">
            <div class="flex justify-between items-start mb-6">
              <span class="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">40%</span>
              <span class="w-3 h-3 rounded-full bg-indigo-600 ring-4 ring-indigo-50"></span>
            </div>
            <h4 class="text-sm font-bold text-slate-900">Faster Task Completion</h4>
            <p class="text-xs text-slate-500 mt-2 leading-relaxed">
              Instant PRDs and automated task synthesis remove spec ambiguity, letting engineers start coding with verified acceptance tests on day one.
            </p>
            <div class="mt-4 pt-3 border-t border-slate-100 text-[10px] font-bold text-indigo-600">
              +14.2% MoM Velocity Increase
            </div>
          </div>

          <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card-glass hover:shadow-xl transition-all">
            <div class="flex justify-between items-start mb-6">
              <span class="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">3x</span>
              <span class="w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-50"></span>
            </div>
            <h4 class="text-sm font-bold text-slate-900">Higher Team Alignment</h4>
            <p class="text-xs text-slate-500 mt-2 leading-relaxed">
              Zero status update meetings. Live commit telemetry and automated velocity dashboards keep managers and executives continuously informed.
            </p>
            <div class="mt-4 pt-3 border-t border-slate-100 text-[10px] font-bold text-blue-600">
              Saves 6 Hours / Week per Dev
            </div>
          </div>

          <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card-glass hover:shadow-xl transition-all">
            <div class="flex justify-between items-start mb-6">
              <span class="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">100%</span>
              <span class="w-3 h-3 rounded-full bg-cyan-600 ring-4 ring-cyan-50"></span>
            </div>
            <h4 class="text-sm font-bold text-slate-900">Real-Time Insights</h4>
            <p class="text-xs text-slate-500 mt-2 leading-relaxed">
              Predictive risk radars flag stagnant PR reviews, third-party API deprecations, and merge conflicts 96 hours before deadlines slip.
            </p>
            <div class="mt-4 pt-3 border-t border-slate-100 text-[10px] font-bold text-cyan-600">
              0% Double-Booking Collisions
            </div>
          </div>

          <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card-glass hover:shadow-xl transition-all">
            <div class="flex justify-between items-start mb-6">
              <span class="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">10k+</span>
              <span class="w-3 h-3 rounded-full bg-violet-600 ring-4 ring-violet-50"></span>
            </div>
            <h4 class="text-sm font-bold text-slate-900">Active Squad Users</h4>
            <p class="text-xs text-slate-500 mt-2 leading-relaxed">
              Adopted by high-growth startups, scale-ups, and consulting squads across 42 countries worldwide.
            </p>
            <div class="mt-4 pt-3 border-t border-slate-100 text-[10px] font-bold text-violet-600">
              Enterprise SOC 2 Tier Ready
            </div>
          </div>
        </div>

        <!-- ================= INTERACTIVE ROI CALCULATOR ================= -->
        <div class="max-w-5xl mx-auto bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 rounded-3xl p-8 sm:p-12 text-white shadow-2xl mb-20 border border-white/10">
          <div class="text-center max-w-xl mx-auto mb-10">
            <span class="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-800 px-3 py-1 rounded-full">
              Interactive ROI Calculator
            </span>
            <h3 class="text-2xl sm:text-3xl font-extrabold mt-3">Calculate Your Engineering Savings</h3>
            <p class="text-xs text-slate-300 mt-2 leading-relaxed">
              See how many productive hours and dollars Sentirx OS recovers for your squad every month.
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <!-- Left Controls -->
            <div class="lg:col-span-6 space-y-6 bg-white/5 p-6 rounded-2xl border border-white/10">
              <!-- Slider 1 -->
              <div>
                <div class="flex justify-between items-center text-xs font-bold mb-2">
                  <span>Squad Size (Engineers & Tech Leads)</span>
                  <span id="roi-size-display" class="text-cyan-400 font-mono text-sm">${this.teamSize} Engineers</span>
                </div>
                <input id="roi-team-size" type="range" min="3" max="100" value="${this.teamSize}" class="w-full accent-cyan-400 cursor-pointer" oninput="PublicWhyChooseView.updateRoi()">
                <div class="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>3</span><span>25</span><span>50</span><span>100+</span>
                </div>
              </div>

              <!-- Slider 2 -->
              <div>
                <div class="flex justify-between items-center text-xs font-bold mb-2">
                  <span>Average Fully-Loaded Rate</span>
                  <span id="roi-rate-display" class="text-indigo-400 font-mono text-sm">$${this.hourlyRate}/hr</span>
                </div>
                <input id="roi-hourly-rate" type="range" min="40" max="250" step="5" value="${this.hourlyRate}" class="w-full accent-indigo-400 cursor-pointer" oninput="PublicWhyChooseView.updateRoi()">
                <div class="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>$40/hr</span><span>$100/hr</span><span>$175/hr</span><span>$250/hr</span>
                </div>
              </div>

              <div class="text-[11px] text-slate-400 italic">
                * Based on recovering 24 hours per engineer/month previously lost to spec rewriting, manual standups, and status pinging.
              </div>
            </div>

            <!-- Right Results Display -->
            <div class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-center">
                <span class="text-xs text-slate-300 font-medium">Monthly Engineering Hours Saved</span>
                <div id="roi-monthly-hours" class="text-3xl font-extrabold text-cyan-400 mt-2">${defaultMonthlyHours.toLocaleString()} hrs</div>
                <span class="text-[10px] text-slate-400 block mt-1">~24 hrs per engineer/mo</span>
              </div>

              <div class="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-center">
                <span class="text-xs text-slate-300 font-medium">Estimated Annual Cost Savings</span>
                <div id="roi-annual-dollars" class="text-3xl font-extrabold text-emerald-400 mt-2">$${defaultAnnualSavings.toLocaleString()}</div>
                <span class="text-[10px] text-slate-400 block mt-1">Direct salary efficiency gain</span>
              </div>

              <div class="sm:col-span-2 p-5 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 border border-white/20 flex items-center justify-between">
                <div>
                  <span class="text-xs text-slate-200 font-bold block">Sprint Delivery Throughput Boost</span>
                  <span class="text-[11px] text-slate-300">More shipped Pull Requests without increasing headcount</span>
                </div>
                <div id="roi-velocity-boost" class="text-xl font-extrabold text-amber-400 bg-white/10 px-3 py-1 rounded-xl">
                  +30% Throughput
                </div>
              </div>

              <div class="sm:col-span-2">
                <button class="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 font-bold text-xs shadow-lg transition" onclick="App.openAuthModal('signup')">
                  Capture These Savings — Launch Free Workspace →
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- ================= HEAD-TO-HEAD COMPARISON TABLE ================= -->
        <div class="max-w-6xl mx-auto mb-20">
          <div class="text-center max-w-xl mx-auto mb-10">
            <h3 class="text-2xl sm:text-3xl font-extrabold text-[#0F2A6B]">How Sentirx OS Compares</h3>
            <p class="text-xs text-slate-500 mt-2">A side-by-side technical evaluation against traditional tools.</p>
          </div>

          <div class="bg-white rounded-3xl border border-slate-200 shadow-card-glass overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead>
                  <tr class="bg-slate-50 border-b border-slate-200">
                    <th class="p-4 sm:p-5 font-bold text-slate-700">Capability</th>
                    <th class="p-4 sm:p-5 font-extrabold text-indigo-700 bg-indigo-50/80 border-x border-indigo-100">Sentirx OS</th>
                    <th class="p-4 sm:p-5 font-bold text-slate-500">Jira / Atlassian</th>
                    <th class="p-4 sm:p-5 font-bold text-slate-500">Linear</th>
                    <th class="p-4 sm:p-5 font-bold text-slate-500">Spreadsheets / Slack</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  <tr>
                    <td class="p-4 sm:p-5 font-bold text-slate-800">Autonomous PRD Synthesis</td>
                    <td class="p-4 sm:p-5 font-bold text-indigo-600 bg-indigo-50/40 border-x border-indigo-100">✓ 90 Seconds Auto</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ Manual Write-up</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ Manual Write-up</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ None</td>
                  </tr>
                  <tr>
                    <td class="p-4 sm:p-5 font-bold text-slate-800">CP-SAT Squad Optimization & Leave Collisions</td>
                    <td class="p-4 sm:p-5 font-bold text-indigo-600 bg-indigo-50/40 border-x border-indigo-100">✓ 14ms Constraint Solver</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ Manual Assigning</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ Manual Assigning</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ Collision-prone</td>
                  </tr>
                  <tr>
                    <td class="p-4 sm:p-5 font-bold text-slate-800">Predictive PR Bottleneck Warning Radar</td>
                    <td class="p-4 sm:p-5 font-bold text-indigo-600 bg-indigo-50/40 border-x border-indigo-100">✓ 96h Early Warning</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ After Deadlines Missed</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ Manual Status Check</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ None</td>
                  </tr>
                  <tr>
                    <td class="p-4 sm:p-5 font-bold text-slate-800">Manager-Ratified Ledger & Invoices</td>
                    <td class="p-4 sm:p-5 font-bold text-indigo-600 bg-indigo-50/40 border-x border-indigo-100">✓ Cryptographic Audit Sync</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ Third-party Plugin</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ None</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ Error-prone Excel</td>
                  </tr>
                  <tr>
                    <td class="p-4 sm:p-5 font-bold text-slate-800">Zero-Crunch Delivery Guarantee</td>
                    <td class="p-4 sm:p-5 font-bold text-indigo-600 bg-indigo-50/40 border-x border-indigo-100">✓ 85% Max Load Limit</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ Unmonitored</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ Unmonitored</td>
                    <td class="p-4 sm:p-5 text-slate-400">✕ Burnout Frequent</td>
                  </tr>
                  <tr>
                    <td class="p-4 sm:p-5 font-bold text-slate-800">Time to Productive Setup</td>
                    <td class="p-4 sm:p-5 font-bold text-emerald-600 bg-indigo-50/40 border-x border-indigo-100">&lt; 2 Minutes</td>
                    <td class="p-4 sm:p-5 text-slate-500">3–6 Weeks (Admin heavy)</td>
                    <td class="p-4 sm:p-5 text-slate-500">1–2 Days</td>
                    <td class="p-4 sm:p-5 text-slate-500">Ongoing Chaos</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
