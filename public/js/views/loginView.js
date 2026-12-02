// View: Login & Register Full View (Clean White & Blue Theme with Soft Cloud Blobs)

window.LoginView = {
  async handleSubmit(event, isRegister) {
    if (event) event.preventDefault();
    const alertBox = document.getElementById('loginAlertBox');
    const submitBtn = document.getElementById('loginSubmitBtn');
    if (alertBox) {
      alertBox.classList.add('hidden');
      alertBox.innerHTML = '';
    }
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Authenticating...</span>`;
    }

    try {
      if (isRegister) {
        const name = document.getElementById('loginViewFullName')?.value.trim() || 'Engineering Lead';
        const email = document.getElementById('loginViewEmail')?.value.trim();
        const role = document.getElementById('formRoleSelect')?.value || 'Manager';
        const pass = document.getElementById('loginViewPassword')?.value;
        if (!email || !pass) throw new Error('Please enter both email and password.');
        await SentirxStore.signup(name, email, role, pass);
      } else {
        const email = document.getElementById('loginViewEmail')?.value.trim();
        const pass = document.getElementById('loginViewPassword')?.value;
        if (!email || !pass) throw new Error('Please enter both email and password.');
        await SentirxStore.login(email, pass);
      }
    } catch (err) {
      if (alertBox) {
        alertBox.classList.remove('hidden');
        alertBox.innerHTML = `
          <div class="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
            <span class="material-symbols-outlined text-base text-red-500">error</span>
            <span>${err.message || 'Authentication failed. Please verify credentials.'}</span>
          </div>
        `;
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = isRegister ? 'Launch Free Workspace & Enter →' : 'Sign In to Workspace →';
      }
    }
  },

  fillDemo(email, pass) {
    const emailEl = document.getElementById('loginViewEmail');
    const passEl = document.getElementById('loginViewPassword');
    if (emailEl) emailEl.value = email;
    if (passEl) passEl.value = pass;
    const alertBox = document.getElementById('loginAlertBox');
    if (alertBox) alertBox.classList.add('hidden');
  },

  render(state) {
    const isRegister = window.location.hash.split('?')[0] === '#register';

    return `
      <div class="relative py-14 px-4 sm:px-6 flex items-center justify-center min-h-[640px] overflow-hidden">
        
        <!-- Faint dot-grid texture beneath cloud blobs -->
        <div class="absolute inset-0 hero-dot-grid opacity-35 pointer-events-none z-0"></div>

        <!-- Layered soft-edged cloud gradient blobs behind login card -->
        <div class="absolute -top-16 -left-16 w-[480px] h-[480px] rounded-full bg-[#7CC3F0] blur-[95px] opacity-35 animate-blob-1 pointer-events-none z-0"></div>
        <div class="absolute -bottom-16 -right-16 w-[520px] h-[520px] rounded-full bg-[#2563EB] blur-[110px] opacity-30 animate-blob-2 pointer-events-none z-0"></div>
        <div class="absolute top-1/2 left-1/4 w-[380px] h-[380px] rounded-full bg-[#BAE6FD] blur-[85px] opacity-30 animate-blob-3 pointer-events-none z-0"></div>

        <!-- Clean Pure White Card Container -->
        <div class="bg-white rounded-3xl p-8 sm:p-10 max-w-md w-full border border-[#E2E8F0] shadow-clean-card relative z-10">
          <!-- Back Link -->
          <div class="mb-6 flex justify-between items-center">
            <a href="#landing" class="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-[#2563EB] transition" style="text-decoration: none;">
              <span>← Back to Overview</span>
            </a>
            <span class="text-[10px] font-bold text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">Workspace Access</span>
          </div>

          <!-- Logo & Brand Header -->
          <div class="text-center mb-6">
            <div class="w-12 h-12 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center mx-auto mb-3 shadow-xs">
              <span class="material-symbols-outlined text-2xl">hub</span>
            </div>
            <h2 class="text-2xl font-extrabold text-[#0F2A6B] tracking-tight">
              ${isRegister ? 'Create Workspace Account' : 'Sign In to Sentirx OS'}
            </h2>
            <p class="text-xs text-slate-500 mt-1">
              ${isRegister ? 'Set up your role to access squad planning and delivery' : 'Manage projects, availability, and team approvals'}
            </p>
          </div>

          <!-- Quick 1-Click Role Demo Switcher -->
          <div class="mb-5 bg-slate-50 p-3.5 rounded-2xl border border-[#E2E8F0]">
            <div class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 text-center">
              Demo Accounts (1-Click Sign In)
            </div>
            <div class="grid grid-cols-3 gap-2">
              <button type="button" class="py-2.5 px-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200 transition shadow-xs flex items-center justify-center gap-1 cursor-pointer" onclick="SentirxStore.exploreWorkspace('Admin')">
                <span class="material-symbols-outlined text-sm">admin_panel_settings</span>
                <span>Admin</span>
              </button>
              <button type="button" class="py-2.5 px-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200 transition shadow-xs flex items-center justify-center gap-1 cursor-pointer" onclick="SentirxStore.exploreWorkspace('Manager')">
                <span class="material-symbols-outlined text-sm">manage_accounts</span>
                <span>Manager</span>
              </button>
              <button type="button" class="py-2.5 px-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold border border-[#E2E8F0] transition shadow-xs flex items-center justify-center gap-1 cursor-pointer" onclick="SentirxStore.exploreWorkspace('Employee')">
                <span class="material-symbols-outlined text-sm">code</span>
                <span>Employee</span>
              </button>
            </div>
          </div>

          <div class="relative my-4 flex items-center justify-center">
            <div class="w-full border-t border-[#E2E8F0]"></div>
            <span class="absolute bg-white px-2.5 text-[10px] font-semibold text-slate-400 uppercase">or enter credentials</span>
          </div>

          <!-- Inline Alert Box for Feedback -->
          <div id="loginAlertBox" class="mb-3 hidden"></div>

          <!-- Credentials Form -->
          <form class="space-y-3.5" onsubmit="LoginView.handleSubmit(event, ${isRegister})">
            ${isRegister ? `
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <input id="loginViewFullName" class="w-full text-xs rounded-xl border border-[#E2E8F0] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] py-2.5 px-3 bg-white text-slate-800" placeholder="Sarah Jenkins" required type="text">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Team Role</label>
                <select id="formRoleSelect" class="w-full text-xs rounded-xl border border-[#E2E8F0] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] py-2.5 px-3 bg-white text-slate-800">
                  <option value="Admin">System Administrator / Resource Governor</option>
                  <option value="Manager">Engineering Manager / Founder</option>
                  <option value="Employee">Senior Developer / Squad Member</option>
                </select>
              </div>
            ` : ''}

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Work Email</label>
              <input id="loginViewEmail" type="email" class="w-full text-xs rounded-xl border border-[#E2E8F0] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] py-2.5 px-3 bg-white text-slate-800" value="${isRegister ? '' : 'alex.reed@sentirx.ai'}" placeholder="you@company.com" required>
            </div>
            <div>
              <div class="flex justify-between items-center mb-1">
                <label class="block text-xs font-semibold text-slate-700">Password</label>
                ${!isRegister ? `
                  <button type="button" class="text-[11px] text-[#2563EB] font-semibold hover:underline transition cursor-pointer" onclick="App.openAuthModal('forgot')" style="background: none; border: none; padding: 0;">Forgot password?</button>
                ` : ''}
              </div>
              <input id="loginViewPassword" type="password" class="w-full text-xs rounded-xl border border-[#E2E8F0] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] py-2.5 px-3 bg-white text-slate-800" value="${isRegister ? '' : 'password123'}" placeholder="At least 6 characters" required>
            </div>

            <button id="loginSubmitBtn" type="submit" class="w-full py-3 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-xs rounded-xl shadow-xs transition mt-2 cursor-pointer">
              ${isRegister ? 'Launch Free Workspace & Enter →' : 'Sign In to Workspace →'}
            </button>
          </form>

          <div class="mt-5 text-center text-xs text-slate-500">
            ${isRegister ? `
              Already registered? 
              <a href="#login" class="text-[#2563EB] font-bold ml-1 hover:underline" style="text-decoration: none;">Sign In</a>
            ` : `
              Don't have an account? 
              <a href="#register" class="text-[#2563EB] font-bold ml-1 hover:underline" style="text-decoration: none;">Sign Up Free</a>
            `}
          </div>
        </div>
      </div>
    `;
  }
};
