// View: Dedicated AI Engine & Neural Task Architecture

window.PublicAiEngineView = {
  activePreset: 'fintech',

  presets: {
    fintech: {
      title: "Fintech Payment Gateway & Webhook Reconciliation",
      prompt: "Build an event-driven payment reconciliation system supporting Stripe, ACH transfers, auto-retry idempotency, and automated ledger balance audits.",
      modules: ["OAuth2 / API Key Service", "Stripe Webhook Ingestion Engine", "Idempotency & Replay Guard", "Manager Audited Ledger"],
      stack: ["Go / Fiber", "PostgreSQL 16", "Redis Streams", "AWS KMS"],
      recommendedSquad: [
        { name: "Priya Nair", role: "Fintech Lead", load: "60%", match: "99.4%" },
        { name: "Marcus Vance", role: "Systems Architect", load: "45%", match: "98.7%" },
        { name: "Alex Reed", role: "Product Manager", load: "50%", match: "97.5%" }
      ],
      velocityScore: "94.8%",
      burnoutCheck: "Zero collisions detected"
    },
    streaming: {
      title: "Real-Time Telemetry & Log Ingestion Mesh",
      prompt: "Construct an ultra-low latency event mesh handling 100k events/sec with Prometheus metrics, Kafka streaming, and ClickHouse OLAP storage.",
      modules: ["Kafka Partition Consumer", "Dynamic Schema Validator", "ClickHouse Ingestion Buffer", "Grafana Alert Webhook"],
      stack: ["Rust / Tokio", "Apache Kafka", "ClickHouse", "Kubernetes"],
      recommendedSquad: [
        { name: "Elena Rostova", role: "VP of Engineering", load: "55%", match: "99.8%" },
        { name: "Marcus Vance", role: "Event Mesh Lead", load: "45%", match: "99.1%" },
        { name: "David Chen", role: "DevOps & Infra", load: "50%", match: "96.4%" }
      ],
      velocityScore: "98.2%",
      burnoutCheck: "Zero collisions detected"
    },
    healthcare: {
      title: "HIPAA-Compliant Patient Portal & EHR Bridge",
      prompt: "Design an end-to-end encrypted medical record portal integrating HL7 FHIR APIs, biometric 2FA, and strict role-based audit trail logging.",
      modules: ["HL7 / FHIR Gateway", "E2E Field Encryption", "Doctor & Patient RBAC Portal", "HIPAA Audit Trail Engine"],
      stack: ["React 19 / TypeScript", "Node.js", "MongoDB Encrypted", "AWS GovCloud"],
      recommendedSquad: [
        { name: "Priya Nair", role: "Fullstack Architect", load: "60%", match: "97.9%" },
        { name: "David Chen", role: "Compliance Lead", load: "50%", match: "98.6%" },
        { name: "Rahul Sharma", role: "Senior Backend Dev", load: "68%", match: "94.2%" }
      ],
      velocityScore: "92.4%",
      burnoutCheck: "Optimal capacity verified"
    }
  },

  selectPreset(key) {
    this.activePreset = key;
    const data = this.presets[key];
    if (!data) return;

    const input = document.getElementById('ai-prompt-input');
    if (input) input.value = data.prompt;

    this.runSimulation();
  },

  runSimulation() {
    const data = this.presets[this.activePreset] || this.presets.fintech;
    const outputContainer = document.getElementById('ai-simulation-output');
    if (!outputContainer) return;

    outputContainer.innerHTML = `
      <div class="p-8 text-center">
        <div class="inline-flex items-center space-x-2 text-indigo-600 mb-2">
          <span class="material-symbols-outlined text-2xl animate-spin">sync</span>
          <span class="text-xs font-bold uppercase tracking-wider">Solving CP-SAT Constraints & Generating PRD...</span>
        </div>
        <p class="text-xs text-slate-500">Evaluating 12 engineers, 4 active sprints, and deadline slack...</p>
      </div>
    `;

    setTimeout(() => {
      outputContainer.innerHTML = `
        <div class="space-y-4 animate-fade-in">
          <!-- Synthesis Header -->
          <div class="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">Synthesized PRD v1.0</span>
              <h4 class="text-sm font-extrabold text-slate-900 mt-1">${data.title}</h4>
            </div>
            <div class="text-right">
              <span class="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">Score: ${data.velocityScore}</span>
            </div>
          </div>

          <!-- Modules Breakdown -->
          <div>
            <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Automated Architecture Modules</span>
            <div class="grid grid-cols-2 gap-2">
              ${data.modules.map(m => `
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-semibold text-slate-800 flex items-center justify-between">
                  <span>${m}</span>
                  <span class="text-emerald-500 font-bold text-xs">✓</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Matched Engineers via CP-SAT -->
          <div>
            <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Optimal Squad Allocation (CP-SAT Solver)</span>
            <div class="space-y-2">
              ${data.recommendedSquad.map(s => `
                <div class="p-2.5 rounded-xl bg-indigo-50/50 border border-indigo-100 flex items-center justify-between text-xs">
                  <div class="flex items-center space-x-2.5">
                    <div class="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center">
                      ${s.name.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <div>
                      <span class="font-bold text-slate-900 block leading-tight">${s.name}</span>
                      <span class="text-[10px] text-slate-500">${s.role}</span>
                    </div>
                  </div>
                  <div class="flex items-center space-x-3 text-[11px]">
                    <span class="text-slate-500">Current Load: <strong>${s.load}</strong></span>
                    <span class="font-bold text-indigo-700 bg-white px-2 py-0.5 rounded border border-indigo-200">${s.match} Match</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Telemetry & Safety Check -->
          <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs text-emerald-800">
            <div class="flex items-center space-x-2">
              <span class="material-symbols-outlined text-base">verified_user</span>
              <span><strong>Collision Guard:</strong> ${data.burnoutCheck}</span>
            </div>
            <span class="font-mono text-[10px]">Latency: 14ms</span>
          </div>

          <!-- Action Button: Transfer to Live Workspace -->
          <div class="pt-2">
            <button class="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold text-xs shadow-md transition flex items-center justify-center space-x-2" onclick="App.enterWorkspace('#planner')">
              <span>Deploy This Spec Into Sentirx Live Workspace</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
            </button>
          </div>
        </div>
      `;
    }, 450);
  },

  render(state) {
    const defaultData = this.presets.fintech;

    return `
      <div class="py-12 px-4 sm:px-8 lg:px-14">
        <!-- Page Header -->
        <div class="max-w-4xl mx-auto text-center mb-16">
          <span class="text-xs font-extrabold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-200/60 px-3.5 py-1.5 rounded-full inline-block mb-4">
            Autonomous Neural Architecture
          </span>
          <h1 class="text-4xl sm:text-5xl font-extrabold text-[#0F2A6B] tracking-tight leading-tight">
            The AI Engine Powering<br>
            <span class="bg-gradient-to-r from-[#0F2A6B] via-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent">
              Zero-Crunch Squad Orchestration
            </span>
          </h1>
          <p class="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Sentirx OS unites multi-agent PRD extraction, Google OR-Tools constraint satisfaction (CP-SAT), real-time commit telemetry, and cryptographic manager ratification.
          </p>
        </div>

        <!-- 4 Core Engine Phases Deep-Dive -->
        <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <!-- Phase 1 -->
          <div class="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-card-glass flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-extrabold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider">Phase 01</span>
                <span class="text-xs text-slate-400 font-mono">Input: Raw Unstructured Data</span>
              </div>
              <h3 class="text-xl font-extrabold text-slate-900 mb-2">Instant PRD Synthesis & Spec Generation</h3>
              <p class="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4">
                Raw meeting transcripts, fragmented Jira tickets, or casual customer Slack threads are digested by specialized agent clusters. Within 90 seconds, Sentirx structures them into standard Product Requirement Documents complete with edge-case handling and technical constraints.
              </p>
              <div class="space-y-2 text-xs text-slate-600">
                <div class="flex items-center space-x-2"><span class="text-emerald-500 font-bold">✓</span><span>Automatic user story mapping & acceptance test boundaries</span></div>
                <div class="flex items-center space-x-2"><span class="text-emerald-500 font-bold">✓</span><span>Cross-system dependency and external API risk tagging</span></div>
                <div class="flex items-center space-x-2"><span class="text-emerald-500 font-bold">✓</span><span>Instant complexity score (Story Points & Estimated Hours)</span></div>
              </div>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span class="text-slate-400">LLM Synthesis Latency</span>
              <span class="font-bold text-indigo-600">820ms average</span>
            </div>
          </div>

          <!-- Phase 2 -->
          <div class="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-card-glass flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-extrabold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">Phase 02</span>
                <span class="text-xs text-slate-400 font-mono">Engine: Google OR-Tools CP-SAT</span>
              </div>
              <h3 class="text-xl font-extrabold text-slate-900 mb-2">Dynamic Engineer Match & Collision Solver</h3>
              <p class="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4">
                Linear programming and constraint optimization algorithms evaluate current squad workload, historical language/framework fluency, active PR throughput, and upcoming medical/personal leave. The result is the mathematically optimal team roster.
              </p>
              <div class="space-y-2 text-xs text-slate-600">
                <div class="flex items-center space-x-2"><span class="text-blue-500 font-bold">✓</span><span>Multi-dimensional skill matrix pairing (React, Go, Postgres, AWS)</span></div>
                <div class="flex items-center space-x-2"><span class="text-blue-500 font-bold">✓</span><span>Burnout prevention cap (flags any engineer loaded &gt; 85%)</span></div>
                <div class="flex items-center space-x-2"><span class="text-blue-500 font-bold">✓</span><span>Automatic leave calendar collision bypass & re-allocation</span></div>
              </div>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span class="text-slate-400">Solver Optimization Speed</span>
              <span class="font-bold text-blue-600">14ms solve time</span>
            </div>
          </div>

          <!-- Phase 3 -->
          <div class="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-card-glass flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-extrabold text-cyan-600 bg-cyan-50 px-3 py-1 rounded-full uppercase tracking-wider">Phase 03</span>
                <span class="text-xs text-slate-400 font-mono">Stream: Live Webhook Telemetry</span>
              </div>
              <h3 class="text-xl font-extrabold text-slate-900 mb-2">Predictive Risk Radar & Blocker Flagging</h3>
              <p class="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4">
                The engine connects directly to GitHub, GitLab, and Linear. It tracks PR review dwell time, merge friction, test run failures, and third-party API deprecations to warn managers 4 days before a sprint deadline is compromised.
              </p>
              <div class="space-y-2 text-xs text-slate-600">
                <div class="flex items-center space-x-2"><span class="text-cyan-500 font-bold">✓</span><span>PR bottleneck detection (reviews stagnant &gt; 24h)</span></div>
                <div class="flex items-center space-x-2"><span class="text-cyan-500 font-bold">✓</span><span>CI/CD pipeline break impact analysis</span></div>
                <div class="flex items-center space-x-2"><span class="text-cyan-500 font-bold">✓</span><span>Proactive decision inbox suggestions with 1-click approvals</span></div>
              </div>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span class="text-slate-400">Mean Early Warning Horizon</span>
              <span class="font-bold text-cyan-600">96 hours before launch</span>
            </div>
          </div>

          <!-- Phase 4 -->
          <div class="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-card-glass flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-extrabold text-violet-600 bg-violet-50 px-3 py-1 rounded-full uppercase tracking-wider">Phase 04</span>
                <span class="text-xs text-slate-400 font-mono">Verification: Manager Ratification</span>
              </div>
              <h3 class="text-xl font-extrabold text-slate-900 mb-2">Manager-Ratified Ledger & Auto Accounting</h3>
              <p class="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4">
                Eliminates manual timesheets and guesswork invoicing. As engineering managers approve pull requests and deliverables, Sentirx creates cryptographic audit log entries directly synchronized with billing hours and Stripe payouts.
              </p>
              <div class="space-y-2 text-xs text-slate-600">
                <div class="flex items-center space-x-2"><span class="text-violet-500 font-bold">✓</span><span>Direct linkage: Approved Commit → Deliverable → Invoice Item</span></div>
                <div class="flex items-center space-x-2"><span class="text-violet-500 font-bold">✓</span><span>Zero manual time reporting required from engineers</span></div>
                <div class="flex items-center space-x-2"><span class="text-violet-500 font-bold">✓</span><span>100% auditable trail for SOC 2 Type II compliance</span></div>
              </div>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span class="text-slate-400">Accounting Administrative Overhead</span>
              <span class="font-bold text-violet-600">Reduced by 92%</span>
            </div>
          </div>
        </div>

        <!-- ================= INTERACTIVE AI PLAYGROUND / PRD SIMULATOR ================= -->
        <div class="max-w-5xl mx-auto bg-white rounded-3xl border border-indigo-200 shadow-xl overflow-hidden mb-20">
          <div class="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 border border-cyan-800 px-2.5 py-1 rounded-full">
                Interactive Simulator
              </span>
              <h3 class="text-xl sm:text-2xl font-extrabold mt-2">Test the AI Neural Synthesizer Live</h3>
              <p class="text-xs text-slate-300 mt-1">Select a sample technical project or enter your own prompt to see real-time squad optimization.</p>
            </div>
            <div class="flex items-center space-x-2">
              <button class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition" onclick="PublicAiEngineView.selectPreset('fintech')">
                Fintech
              </button>
              <button class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition" onclick="PublicAiEngineView.selectPreset('streaming')">
                Event Streaming
              </button>
              <button class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition" onclick="PublicAiEngineView.selectPreset('healthcare')">
                Healthcare EHR
              </button>
            </div>
          </div>

          <div class="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <!-- Left Input -->
            <div class="lg:col-span-6 flex flex-col justify-between">
              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Product Specification Input</label>
                <textarea id="ai-prompt-input" rows="5" class="w-full text-xs sm:text-sm rounded-2xl border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 p-3.5 bg-slate-50 leading-relaxed font-sans" placeholder="Describe the technical requirements for your engineering project...">${defaultData.prompt}</textarea>
                <div class="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Engine: Sentirx Neural v3.4</span>
                  <span>Constraints: 12 Senior Engineers</span>
                </div>
              </div>
              <div class="mt-6">
                <button class="w-full py-3.5 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-lg shadow-indigo-600/30 transition flex items-center justify-center space-x-2" onclick="PublicAiEngineView.runSimulation()">
                  <span class="material-symbols-outlined text-base">psychology</span>
                  <span>Synthesize Autonomous PRD & Squad</span>
                </button>
              </div>
            </div>

            <!-- Right Output Simulator -->
            <div class="lg:col-span-6 bg-slate-50/70 rounded-2xl p-5 border border-slate-200/80 min-h-[340px]" id="ai-simulation-output">
              <!-- Initial rendered output -->
              <div class="space-y-4">
                <div class="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">Synthesized PRD v1.0</span>
                    <h4 class="text-sm font-extrabold text-slate-900 mt-1">${defaultData.title}</h4>
                  </div>
                  <div class="text-right">
                    <span class="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">Score: ${defaultData.velocityScore}</span>
                  </div>
                </div>

                <div>
                  <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Automated Architecture Modules</span>
                  <div class="grid grid-cols-2 gap-2">
                    ${defaultData.modules.map(m => `
                      <div class="p-2.5 rounded-xl bg-white border border-slate-200/80 text-xs font-semibold text-slate-800 flex items-center justify-between">
                        <span>${m}</span>
                        <span class="text-emerald-500 font-bold text-xs">✓</span>
                      </div>
                    `).join('')}
                  </div>
                </div>

                <div>
                  <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Optimal Squad Allocation (CP-SAT Solver)</span>
                  <div class="space-y-2">
                    ${defaultData.recommendedSquad.map(s => `
                      <div class="p-2.5 rounded-xl bg-white border border-indigo-100 flex items-center justify-between text-xs">
                        <div class="flex items-center space-x-2.5">
                          <div class="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center">
                            ${s.name.split(' ').map(n=>n[0]).join('')}
                          </div>
                          <div>
                            <span class="font-bold text-slate-900 block leading-tight">${s.name}</span>
                            <span class="text-[10px] text-slate-500">${s.role}</span>
                          </div>
                        </div>
                        <div class="flex items-center space-x-3 text-[11px]">
                          <span class="text-slate-500">Current Load: <strong>${s.load}</strong></span>
                          <span class="font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">${s.match} Match</span>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>

                <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs text-emerald-800">
                  <div class="flex items-center space-x-2">
                    <span class="material-symbols-outlined text-base">verified_user</span>
                    <span><strong>Collision Guard:</strong> ${defaultData.burnoutCheck}</span>
                  </div>
                  <span class="font-mono text-[10px]">Latency: 14ms</span>
                </div>

                <div class="pt-2">
                  <button class="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold text-xs shadow-md transition flex items-center justify-center space-x-2" onclick="App.enterWorkspace('#planner')">
                    <span>Deploy This Spec Into Sentirx Live Workspace</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Technical Benchmarks Strip -->
        <div class="max-w-5xl mx-auto rounded-3xl bg-slate-900 text-white p-8 border border-slate-800 flex flex-wrap items-center justify-around gap-6 text-center">
          <div>
            <div class="text-3xl font-extrabold text-cyan-400">14ms</div>
            <div class="text-xs text-slate-400 mt-1">Constraint Solve Time</div>
          </div>
          <div class="hidden sm:block w-px h-10 bg-slate-800"></div>
          <div>
            <div class="text-3xl font-extrabold text-indigo-400">98.2%</div>
            <div class="text-xs text-slate-400 mt-1">Team Synergy Rating</div>
          </div>
          <div class="hidden sm:block w-px h-10 bg-slate-800"></div>
          <div>
            <div class="text-3xl font-extrabold text-emerald-400">0.00%</div>
            <div class="text-xs text-slate-400 mt-1">Double-Booking Collision Rate</div>
          </div>
          <div class="hidden sm:block w-px h-10 bg-slate-800"></div>
          <div>
            <div class="text-3xl font-extrabold text-amber-400">&lt; 90s</div>
            <div class="text-xs text-slate-400 mt-1">Raw Brief to Complete PRD</div>
          </div>
        </div>
      </div>
    `;
  }
};
