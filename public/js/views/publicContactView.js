// View: Dedicated Contact Us & Enterprise Demo Scheduling

window.PublicContactView = {
  handleSubmit(event) {
    if (event) event.preventDefault();
    const nameInput = document.getElementById('contact-name');
    const name = nameInput ? nameInput.value : 'there';

    SentirxStore.showToast(`Thank you, ${name}! Your demo request has been booked. Check your inbox.`);

    // Reset form
    const form = document.getElementById('enterprise-contact-form');
    if (form) form.reset();

    // Show confirmation card
    const statusBox = document.getElementById('contact-status-box');
    if (statusBox) {
      statusBox.classList.remove('hidden');
      setTimeout(() => {
        statusBox.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  },

  toggleFaq(index) {
    const el = document.getElementById(`faq-answer-${index}`);
    const icon = document.getElementById(`faq-icon-${index}`);
    if (!el) return;
    if (el.classList.contains('hidden')) {
      el.classList.remove('hidden');
      if (icon) icon.textContent = '−';
    } else {
      el.classList.add('hidden');
      if (icon) icon.textContent = '+';
    }
  },

  render(state) {
    const faqs = [
      {
        q: "How does the optimizer avoid double-booking engineers?",
        a: "Sentirx OS runs a deterministic 2-Stage constraint filter. Stage 1 checks each engineer's approved leave schedule, availability flag, and weekly capacity limit (default 80–85%). Stage 2 ranks only eligible engineers on skill proficiency and free hours."
      },
      {
        q: "How are timesheets and milestone invoices tracked?",
        a: "Engineers log hours against active deliverables or submit weekly timesheets for manager approval. Approved project deliverables and hourly billing rates are compiled directly in the Invoicing view with CSV export."
      },
      {
        q: "What roles and permissions are supported?",
        a: "The workspace includes three interconnected roles: Admin (adds Managers and Employees, configures capacity thresholds and global rebalancing), Manager (tracks team progress, handles sick leave collisions, and approves recommendations), and Employee (logs hours, flags blockers, and manages leave)."
      },
      {
        q: "What happens when an engineer reports sick or unexpected leave?",
        a: "Active non-Done deliverables assigned to that engineer are automatically flagged as Needs Attention, colliding tasks generate replacement recommendations in the Decision Inbox, and the optimizer excludes the engineer until marked healthy."
      },
      {
        q: "How are changes and assignments audited?",
        a: "Every allocation approval, leave update, role change, and rebalance action writes a record to the database Audit Log capturing the actor, timestamp, rationale, and before/after state values."
      }
    ];

    return `
      <div class="py-12 px-4 sm:px-8 lg:px-14">
        <!-- Page Header -->
        <div class="max-w-4xl mx-auto text-center mb-16">
          <span class="text-xs font-extrabold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-200/60 px-3.5 py-1.5 rounded-full inline-block mb-4">
            Direct Architecture Access
          </span>
          <h1 class="text-4xl sm:text-5xl font-extrabold text-[#0F2A6B] tracking-tight leading-tight">
            Schedule an Enterprise Demo<br>
            <span class="bg-gradient-to-r from-[#0F2A6B] via-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent">
              Or Procure Dedicated Squads
            </span>
          </h1>
          <p class="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Speak directly with our technical architecture team. Discover how Sentirx OS will optimize your specific engineering workflows and eliminate crunch.
          </p>
        </div>

        <!-- Split Grid: Form on Left, Contact Channels on Right -->
        <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <!-- Left: Enterprise Form -->
          <div class="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-card-glass">
            <h3 class="text-xl font-extrabold text-slate-900 mb-2">Book a Live Architecture Session</h3>
            <p class="text-xs text-slate-500 mb-6">Our solutions architects respond within 2 hours with a personalized sandbox link.</p>

            <div id="contact-status-box" class="hidden mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              <div class="flex items-center space-x-2 font-bold mb-1">
                <span>✓</span><span>Demo Request Logged</span>
              </div>
              <p>Your inquiry has been recorded locally for team follow-up.</p>
            </div>

            <form id="enterprise-contact-form" class="space-y-4" onsubmit="PublicContactView.handleSubmit(event)">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Full Name</label>
                  <input id="contact-name" class="w-full text-xs rounded-xl border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 py-2.5 px-3 bg-slate-50" placeholder="Elena Vance" required type="text">
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Work Email</label>
                  <input class="w-full text-xs rounded-xl border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 py-2.5 px-3 bg-slate-50" placeholder="elena@enterprise.com" required type="email">
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Company / Organization</label>
                  <input class="w-full text-xs rounded-xl border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 py-2.5 px-3 bg-slate-50" placeholder="Stripe or Series A Startup" required type="text">
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Engineering Squad Size</label>
                  <select class="w-full text-xs rounded-xl border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 py-2.5 px-3 bg-slate-50">
                    <option>5 – 15 Engineers</option>
                    <option>16 – 50 Engineers</option>
                    <option>51 – 150 Engineers</option>
                    <option>150+ Enterprise Scale</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Primary Objective</label>
                <select class="w-full text-xs rounded-xl border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 py-2.5 px-3 bg-slate-50">
                  <option>Live Product Walkthrough & CP-SAT Demo</option>
                  <option>Procure Dedicated Pre-Vetted Tech Squad</option>
                  <option>SOC 2 & Security Compliance Audit Review</option>
                  <option>Custom Enterprise Pilot Sponsorship</option>
                </select>
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Preferred Time Slot for Demo</label>
                <div class="grid grid-cols-3 gap-2">
                  <label class="p-2.5 rounded-xl border border-slate-200 text-center cursor-pointer hover:border-indigo-300 transition block text-[11px] font-semibold text-slate-700 bg-slate-50">
                    <input type="radio" name="slot" checked class="hidden">
                    <span>Tomorrow 10 AM PST</span>
                  </label>
                  <label class="p-2.5 rounded-xl border border-slate-200 text-center cursor-pointer hover:border-indigo-300 transition block text-[11px] font-semibold text-slate-700 bg-slate-50">
                    <input type="radio" name="slot" class="hidden">
                    <span>Tomorrow 2 PM PST</span>
                  </label>
                  <label class="p-2.5 rounded-xl border border-slate-200 text-center cursor-pointer hover:border-indigo-300 transition block text-[11px] font-semibold text-slate-700 bg-slate-50">
                    <input type="radio" name="slot" class="hidden">
                    <span>Thursday 11 AM PST</span>
                  </label>
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Project Details or Questions (Optional)</label>
                <textarea rows="3" class="w-full text-xs rounded-xl border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 p-3 bg-slate-50" placeholder="Tell us about your tech stack, upcoming milestones, or bottlenecks..."></textarea>
              </div>

              <button class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 hover:from-indigo-700 hover:to-cyan-700 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition" type="submit">
                Request Architecture Demo & Sandbox Access →
              </button>
            </form>
          </div>

          <!-- Right: Direct Channels & Operational Details -->
          <div class="lg:col-span-5 flex flex-col justify-between space-y-6">
            <!-- Channel 1: Enterprise Direct -->
            <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card-glass">
              <div class="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mb-3">
                <span class="material-symbols-outlined text-xl">mail</span>
              </div>
              <h4 class="text-sm font-bold text-slate-900">Direct Enterprise Desk</h4>
              <p class="text-xs text-slate-500 mt-1">For RFP submissions, custom pricing, and SLA reviews.</p>
              <a href="mailto:enterprise@sentirx.ai" class="text-xs font-bold text-indigo-600 hover:underline block mt-2 font-mono">
                enterprise@sentirx.ai
              </a>
            </div>

            <!-- Channel 2: 24/7 Hotline -->
            <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card-glass">
              <div class="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold mb-3">
                <span class="material-symbols-outlined text-xl">phone_in_talk</span>
              </div>
              <h4 class="text-sm font-bold text-slate-900">Operations & Urgent Procurement</h4>
              <p class="text-xs text-slate-500 mt-1">Speak directly with a solutions lead Monday through Friday.</p>
              <span class="text-xs font-bold text-slate-800 block mt-2 font-mono">
                +1 (415) 890-7620
              </span>
            </div>

            <!-- Channel 3: Headquarters & Security -->
            <div class="bg-slate-900 rounded-3xl p-6 text-white border border-slate-800 shadow-xl">
              <div class="flex items-center space-x-2 text-cyan-400 font-bold text-xs uppercase tracking-wider mb-2">
                <span class="w-2 h-2 rounded-full bg-cyan-400"></span>
                <span>Global Technical Presence</span>
              </div>
              <div class="space-y-3 text-xs text-slate-300">
                <div>
                  <span class="font-bold text-white block">San Francisco HQ</span>
                  <span>535 Mission St, 14th Floor, San Francisco, CA 94105</span>
                </div>
                <div>
                  <span class="font-bold text-white block">Bengaluru Engineering Hub</span>
                  <span>100 Feet Rd, Indiranagar, Bengaluru, KA 560038</span>
                </div>
                <div class="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px]">
                  <span class="text-slate-400">SOC 2 Type II Certified</span>
                  <span class="text-emerald-400 font-bold">100% In Compliance</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- ================= ENTERPRISE FAQ ACCORDION ================= -->
        <div class="max-w-4xl mx-auto mb-16">
          <div class="text-center mb-10">
            <span class="text-xs font-extrabold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-200/60 px-3.5 py-1.5 rounded-full inline-block mb-3">
              Common Questions
            </span>
            <h3 class="text-2xl sm:text-3xl font-extrabold text-[#0F2A6B]">Frequently Asked Questions</h3>
          </div>

          <div class="space-y-3">
            ${faqs.map((f, i) => `
              <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
                <button class="w-full p-4 sm:p-5 text-left flex items-center justify-between font-bold text-xs sm:text-sm text-slate-900 hover:text-indigo-600 transition" onclick="PublicContactView.toggleFaq(${i})">
                  <span>${f.q}</span>
                  <span id="faq-icon-${i}" class="text-base text-slate-400 ml-4 font-mono font-bold shrink-0">${i === 0 ? '−' : '+'}</span>
                </button>
                <div id="faq-answer-${i}" class="px-4 sm:px-5 pb-5 text-xs text-slate-500 leading-relaxed ${i === 0 ? '' : 'hidden'}">
                  ${f.a}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }
};
