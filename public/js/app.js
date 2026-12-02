// Sentirx OS - Application Bootstrapper & Shell Renderer (Resource Allocation Engine)

var App = window.App = {
  isSearchOpen: false,
  isNotifOpen: false,
  isRoleMenuOpen: false,
  isTopbarUserMenuOpen: false,
  isMobileMenuOpen: false,
  isPublicUserMenuOpen: false,
  isSidebarCollapsed: false,
  isMobileSidebarOpen: false,
  pendingWorkspaceHash: null,
  authModalMode: null,

  async init() {
    await SentirxStore.init();
    this.renderShell();
    Router.init();

    // Re-render when state changes
    SentirxStore.subscribe(() => {
      this.renderShell();
      Router.handleRoute();
    });

    // Keyboard shortcuts: ⌘K or Ctrl+K for search
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.toggleSearch();
      }
      if (e.key === 'Escape') {
        this.closeAllOverlays();
      }
    });

    // Global click listener to close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
      if (this.isRoleMenuOpen && !e.target.closest('.user-profile-card') && !e.target.closest('#roleMenuDropdown')) {
        this.isRoleMenuOpen = false;
        this.renderShell();
      }
      if (this.isNotifOpen && !e.target.closest('.icon-btn') && !e.target.closest('#notifDropdownPanel')) {
        this.isNotifOpen = false;
        this.renderShell();
      }
      if (this.isTopbarUserMenuOpen && !e.target.closest('#topbarUserMenuBtn') && !e.target.closest('#topbarUserDropdown')) {
        this.isTopbarUserMenuOpen = false;
        this.renderShell();
      }
      if (this.isPublicUserMenuOpen && !e.target.closest('#publicUserMenuBtn') && !e.target.closest('#publicUserDropdown')) {
        this.isPublicUserMenuOpen = false;
        this.renderShell();
      }
      if (e.target && e.target.id === 'modal-backdrop') {
        this.closeAuthModal();
      }
    });
  },

  lastRenderedShellType: null,

  renderShell() {
    const { currentUser, decisions, notifications, isAuthenticated } = SentirxStore.state;
    const pendingCount = (Array.isArray(decisions) ? decisions : []).filter(d => d.status === 'Pending').length;
    const currentHash = window.location.hash.split('?')[0] || '#landing';
    const isPublic = window.Router && window.Router.isPublicRoute ? window.Router.isPublicRoute(currentHash) : false;
    this.lastRenderedShellType = isPublic ? 'public' : 'workspace';

    // RENDER PUBLIC FRONT END SHELL
    if (isPublic) {
      const isDark = SentirxStore.state.themeMode === 'dark';
      document.getElementById('app').innerHTML = `
        <div class="min-h-screen ${isDark ? 'bg-[#0a0e1a] text-slate-100' : 'bg-[#F8FAFF] text-slate-800'} antialiased font-sans relative selection:bg-indigo-600/15 selection:text-indigo-900">
          
          <!-- STICKY TOP NAVIGATION BAR (CRISP EXECUTIVE FROSTED GLASS) -->
          <header class="sticky top-0 z-40 w-full backdrop-blur-xl ${isDark ? 'bg-[#0f1629]/90 border-slate-800/80' : 'bg-white/85 border-slate-200/80'} border-b shadow-soft transition-all" data-purpose="main-navigation">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
              <!-- Logo -->
              <a class="flex items-center space-x-2.5 group shrink-0" href="#landing" style="text-decoration: none;">
                <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4f46e5] to-[#2563eb] flex items-center justify-center shadow-sm shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-200">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3" viewBox="0 0 24 24">
                    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
                  </svg>
                </div>
                <div class="flex items-baseline space-x-2">
                  <span class="text-xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-[#0F172A]'}">Sentirx<span class="text-[#4f46e5]">OS</span></span>
                </div>
              </a>

              <!-- Centered Navigation Links (Desktop) -->
              <nav class="hidden md:flex items-center space-x-1">
                <a class="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${currentHash === '#features' ? 'text-[#2563EB] bg-blue-50 font-bold border border-blue-200/80' : isDark ? 'text-slate-300 hover:text-white hover:bg-slate-800/70' : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-100/80'}" href="#features">Features</a>
                <a class="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${currentHash === '#squad-leaders' ? 'text-[#2563EB] bg-blue-50 font-bold border border-blue-200/80' : isDark ? 'text-slate-300 hover:text-white hover:bg-slate-800/70' : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-100/80'}" href="#squad-leaders">Solutions</a>
                <a class="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${currentHash === '#why-choose' ? 'text-[#2563EB] bg-blue-50 font-bold border border-blue-200/80' : isDark ? 'text-slate-300 hover:text-white hover:bg-slate-800/70' : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-100/80'}" href="#why-choose">Architecture</a>
                <a class="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${currentHash === '#contact' ? 'text-[#2563EB] bg-blue-50 font-bold border border-blue-200/80' : isDark ? 'text-slate-300 hover:text-white hover:bg-slate-800/70' : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-100/80'}" href="#contact">Contact</a>
              </nav>

              <!-- Right Header Actions (Desktop & Mobile) -->
              <div class="flex items-center space-x-2.5">
                <!-- Theme Toggle Button -->
                <button type="button" class="w-9 h-9 rounded-xl border ${isDark ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'} flex items-center justify-center transition cursor-pointer shadow-xs" onclick="SentirxStore.toggleThemeMode()" title="Toggle Dark/Light Mode" aria-label="Toggle Dark/Light Mode">
                  <span class="material-symbols-outlined text-lg">${isDark ? 'light_mode' : 'dark_mode'}</span>
                </button>

                <!-- Auth Buttons OR Logged-in User + Workspace Access -->
                ${isAuthenticated ? `
                  <!-- Workspace Launch CTA (Visible Only After Sign In) -->
                  <a href="${currentUser && currentUser.role === 'Admin' ? '#admin' : currentUser && currentUser.role === 'Employee' ? '#tasks' : '#home'}" class="px-4 py-2 rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#2563eb] hover:from-[#4338ca] hover:to-[#1d4ed8] text-white text-xs font-bold transition shadow-sm shadow-indigo-500/25 hover:shadow-md flex items-center space-x-1.5 whitespace-nowrap cursor-pointer hover:-translate-y-0.5" style="text-decoration: none; color: #ffffff !important;" title="Open Sentirx OS Workspace">
                    <span class="material-symbols-outlined text-sm" style="font-size: 16px;">bolt</span>
                    <span>Open Workspace</span>
                  </a>

                  <div class="relative">
                    <button id="publicUserMenuBtn" type="button" class="flex items-center space-x-2 py-1 px-2.5 rounded-xl border ${isDark ? 'border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700' : 'border-slate-200 bg-white hover:border-indigo-200 hover:bg-indigo-50/40'} transition cursor-pointer" onclick="App.togglePublicUserMenu()">
                      <img src="${currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}" class="w-6 h-6 rounded-full object-cover border border-slate-200">
                      <span class="text-xs font-bold ${isDark ? 'text-slate-100' : 'text-slate-700'} hidden md:inline-block">${currentUser.name}</span>
                      <span class="text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-[#4f46e5] font-bold border border-indigo-200/80 hidden lg:inline-block">${currentUser.role}</span>
                      <span class="material-symbols-outlined text-sm text-slate-400">expand_more</span>
                    </button>

                    ${this.isPublicUserMenuOpen ? `
                      <div id="publicUserDropdown" class="absolute right-0 top-11 w-56 ${isDark ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-white border-slate-200 text-slate-700'} border rounded-2xl shadow-xl p-2 z-50">
                        <div class="px-3 py-2 border-b ${isDark ? 'border-slate-800' : 'border-slate-100'} text-xs">
                          <div class="font-bold ${isDark ? 'text-white' : 'text-slate-900'}">${currentUser.name}</div>
                          <div class="text-[11px] text-slate-500 truncate">${currentUser.email}</div>
                          <span class="inline-block mt-1 text-[10px] px-2 py-0.5 rounded bg-indigo-50 text-[#4f46e5] font-bold border border-indigo-200">${currentUser.role} View</span>
                        </div>
                        <div class="p-1 space-y-1">
                          <a href="${currentUser.role === 'Admin' ? '#admin' : currentUser.role === 'Employee' ? '#tasks' : '#home'}" class="flex items-center gap-2 px-3 py-2 text-xs font-semibold ${isDark ? 'text-slate-200 hover:bg-slate-800' : 'text-slate-700 hover:bg-indigo-50 hover:text-[#4f46e5]'} rounded-lg transition" style="text-decoration: none;" onclick="App.isPublicUserMenuOpen = false;">
                            <span class="material-symbols-outlined text-sm">dashboard</span>
                            <span>Open Workspace</span>
                          </a>
                          <button type="button" class="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg transition text-left cursor-pointer" onclick="SentirxStore.logout(); App.isPublicUserMenuOpen = false;">
                            <span class="material-symbols-outlined text-sm">logout</span>
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </div>
                    ` : ''}
                  </div>
                ` : `
                  <button type="button" class="text-xs font-semibold border ${isDark ? 'border-slate-700 bg-slate-800/70 text-slate-200 hover:text-white hover:bg-slate-800' : 'border-transparent bg-transparent text-slate-700 hover:text-[#4f46e5] hover:bg-slate-100/80'} px-3.5 py-2 rounded-xl transition whitespace-nowrap cursor-pointer" onclick="App.openAuthModal('signin')">
                    Sign In
                  </button>
                  <button type="button" class="hidden sm:inline-flex text-xs font-bold border-0 text-white bg-gradient-to-r from-[#4f46e5] to-[#2563eb] hover:from-[#4338ca] hover:to-[#1d4ed8] px-4 py-2 rounded-xl transition whitespace-nowrap cursor-pointer shadow-sm shadow-indigo-500/20" style="color: #ffffff !important;" onclick="App.openAuthModal('signup')">
                    Sign Up Free
                  </button>
                `}

                <!-- Mobile Hamburger Toggle Button -->
                <button type="button" class="md:hidden p-2 rounded-xl ${isDark ? 'text-slate-200 hover:text-white hover:bg-slate-800' : 'text-slate-700 hover:text-[#4f46e5] hover:bg-slate-100'} transition cursor-pointer" onclick="App.toggleMobileMenu()" aria-label="Toggle navigation menu">
                  <span class="material-symbols-outlined text-2xl">${this.isMobileMenuOpen ? 'close' : 'menu'}</span>
                </button>
              </div>
            </div>

            <!-- Mobile Drawer Menu (< md screens) -->
            ${this.isMobileMenuOpen ? `
              <div class="mobile-nav-backdrop md:hidden" onclick="App.toggleMobileMenu()"></div>
              <div class="mobile-nav-menu md:hidden ${isDark ? 'bg-[#0f1629] border-slate-800 text-slate-100' : 'bg-white border-[#E2E8F0] text-slate-800'} border-b shadow-xl">
                <div class="flex justify-between items-center pb-2 border-b ${isDark ? 'border-slate-800' : 'border-[#E2E8F0]'}">
                  <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Navigation Menu</span>
                  <button type="button" class="text-slate-400 hover:text-slate-700 p-1 cursor-pointer" onclick="App.toggleMobileMenu()">
                    <span class="material-symbols-outlined text-lg">close</span>
                  </button>
                </div>
                <div class="flex flex-col gap-1 py-1">
                  <a class="px-3 py-2 rounded-lg text-xs font-semibold ${currentHash === '#features' ? 'text-[#2563EB] bg-blue-50 font-bold' : isDark ? 'text-slate-200 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'}" href="#features" onclick="App.isMobileMenuOpen = false;">Features</a>
                  <a class="px-3 py-2 rounded-lg text-xs font-semibold ${currentHash === '#squad-leaders' ? 'text-[#2563EB] bg-blue-50 font-bold' : isDark ? 'text-slate-200 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'}" href="#squad-leaders" onclick="App.isMobileMenuOpen = false;">Solutions</a>
                  <a class="px-3 py-2 rounded-lg text-xs font-semibold ${currentHash === '#why-choose' ? 'text-[#2563EB] bg-blue-50 font-bold' : isDark ? 'text-slate-200 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'}" href="#why-choose" onclick="App.isMobileMenuOpen = false;">Architecture</a>
                  <a class="px-3 py-2 rounded-lg text-xs font-semibold ${currentHash === '#contact' ? 'text-[#2563EB] bg-blue-50 font-bold' : isDark ? 'text-slate-200 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'}" href="#contact" onclick="App.isMobileMenuOpen = false;">Contact</a>
                </div>
                <div class="pt-3 mt-2 border-t ${isDark ? 'border-slate-800' : 'border-slate-200'} flex flex-col gap-2">
                  ${isAuthenticated ? `
                    <div class="flex items-center justify-between pb-2">
                      <div class="flex items-center gap-2">
                        <img src="${currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}" class="w-7 h-7 rounded-full object-cover border border-slate-200">
                        <div>
                          <div class="text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}">${currentUser.name}</div>
                          <div class="text-[10px] text-slate-500">${currentUser.email}</div>
                        </div>
                      </div>
                      <button type="button" class="text-xs font-semibold text-red-600 hover:text-red-700 py-1 px-2.5 rounded-lg bg-red-50 border border-red-200" onclick="App.isMobileMenuOpen = false; SentirxStore.logout();">
                        Sign Out
                      </button>
                    </div>
                    <button type="button" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#2563eb] text-white text-xs font-bold text-center cursor-pointer" onclick="App.isMobileMenuOpen = false; App.enterWorkspace();">⚡ Open Workspace</button>
                  ` : `
                    <div class="flex gap-2">
                      <button type="button" class="flex-1 py-2.5 rounded-xl ${isDark ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'} text-xs font-bold text-center cursor-pointer" onclick="App.isMobileMenuOpen = false; App.openAuthModal('signin');">Sign In</button>
                      <button type="button" class="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#2563eb] text-white text-xs font-bold text-center cursor-pointer" onclick="App.isMobileMenuOpen = false; App.openAuthModal('signup');">Sign Up Free</button>
                    </div>
                  `}
                </div>
              </div>
            ` : ''}
          </header>

          <!-- Dynamic Public View Content -->
          <main id="viewContainer" class="relative z-10"></main>

          <!-- Shared Public Footer (Clean Executive Slate & Indigo Theme) -->
          <footer class="${isDark ? 'bg-[#0d1322] border-slate-800' : 'bg-[#F8FAFC] border-slate-200'} border-t pt-12 pb-10 px-6 sm:px-10 lg:px-14 relative z-10" data-purpose="site-footer">
            <div class="max-w-6xl mx-auto">
              <div class="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b ${isDark ? 'border-slate-800' : 'border-slate-200'}">
                <div class="flex items-center space-x-2.5">
                  <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-[#4f46e5] to-[#2563eb] flex items-center justify-center shadow-xs">
                    <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2.3" viewBox="0 0 24 24">
                      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
                    </svg>
                  </div>
                  <span class="text-lg font-black ${isDark ? 'text-white' : 'text-[#0F172A]'} tracking-tight">Sentirx<span class="text-[#4f46e5]">OS</span></span>
                </div>
                <div class="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}">
                  <a class="hover:text-[#4f46e5] transition" href="#landing">Home</a>
                  <a class="hover:text-[#4f46e5] transition" href="#features">Features</a>
                  <a class="hover:text-[#4f46e5] transition" href="#squad-leaders">Solutions</a>
                  <a class="hover:text-[#4f46e5] transition" href="#why-choose">Architecture</a>
                  <a class="hover:text-[#4f46e5] transition" href="#contact">Contact</a>
                  <a class="text-[#4f46e5] font-bold hover:underline transition" href="#benchmarks" title="System Architecture & Performance Benchmarks">System Benchmarks & SLA</a>
                </div>
                <div class="flex items-center space-x-2.5">
                  ${isAuthenticated ? `
                    <button class="px-4 py-2 rounded-full bg-gradient-to-r from-[#4f46e5] to-[#2563eb] text-white text-xs font-bold hover:from-[#4338ca] hover:to-[#1d4ed8] transition shadow-xs cursor-pointer" onclick="App.enterWorkspace()">
                      Open Workspace
                    </button>
                  ` : `
                    <button class="px-4 py-2 rounded-full bg-indigo-50 hover:bg-indigo-100 text-[#4f46e5] border border-indigo-200 text-xs font-bold transition cursor-pointer" onclick="App.openAuthModal('signin')">
                      Sign In
                    </button>
                    <button class="px-4 py-2 rounded-full bg-gradient-to-r from-[#4f46e5] to-[#2563eb] text-white text-xs font-bold hover:from-[#4338ca] hover:to-[#1d4ed8] transition shadow-xs cursor-pointer" onclick="App.openAuthModal('signup')">
                      Get Started Free
                    </button>
                  `}
                </div>
              </div>
              <div class="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
                <p>© <span id="current-year">2026</span> Sentirx OS · Autonomous Project Intelligence & Squad Orchestration</p>
                <div class="flex space-x-5">
                  <a class="hover:text-slate-800 transition" href="#contact">Support</a>
                  <a class="hover:text-slate-800 transition" href="#contact">FAQ</a>
                  <a class="hover:text-slate-800 transition" href="#why-choose">Architecture</a>
                </div>
              </div>
            </div>
          </footer>
        </div>

        <!-- PUBLIC AUTH MODALS BACKDROP & DIALOGS -->
        <div class="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[60] ${this.authModalMode ? 'flex opacity-100' : 'hidden opacity-0'} transition-opacity duration-200 items-center justify-center p-4" id="modal-backdrop">
          <!-- SIGN IN MODAL -->
          <div class="${isDark ? 'bg-[#121829] border-slate-700 text-slate-100' : 'bg-white border-slate-200'} w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl relative border ${this.authModalMode === 'signin' ? 'scale-100' : 'hidden scale-95'} transition-all duration-200" id="modal-signin">
            <button type="button" class="absolute top-5 right-5 bg-transparent border-0 text-slate-400 hover:text-slate-600 transition cursor-pointer" onclick="App.closeAuthModal()">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
            </button>
            <div class="mb-5 text-center">
              <div class="mx-auto w-11 h-11 mb-2.5 flex items-center justify-center rounded-2xl bg-indigo-50 text-[#4f46e5] font-bold border border-indigo-200 shadow-xs">
                <span class="material-symbols-outlined text-xl">hub</span>
              </div>
              <h3 class="text-xl font-extrabold ${isDark ? 'text-white' : 'text-[#0F172A]'} tracking-tight">Sign In to Sentirx OS</h3>
              <p class="text-xs text-slate-500 mt-1">Manage projects, availability, and team approvals</p>
            </div>

            <!-- Quick 1-Click Role Login Demo Buttons -->
            <div class="mb-4">
              <div class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 text-center">
                Demo Accounts (1-Click Sign In)
              </div>
              <div class="grid grid-cols-3 gap-2">
                <button type="button" class="py-2.5 px-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold transition flex items-center justify-center space-x-1 cursor-pointer" onclick="App.closeAuthModal(); SentirxStore.exploreWorkspace('Admin');">
                  <span class="material-symbols-outlined text-sm">admin_panel_settings</span>
                  <span>Admin</span>
                </button>
                <button type="button" class="py-2.5 px-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-[#4f46e5] text-xs font-bold transition flex items-center justify-center space-x-1 cursor-pointer" onclick="App.closeAuthModal(); SentirxStore.exploreWorkspace('Manager');">
                  <span class="material-symbols-outlined text-sm">manage_accounts</span>
                  <span>Manager</span>
                </button>
                <button type="button" class="py-2.5 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold transition flex items-center justify-center space-x-1 cursor-pointer" onclick="App.closeAuthModal(); SentirxStore.exploreWorkspace('Employee');">
                  <span class="material-symbols-outlined text-sm">code</span>
                  <span>Employee</span>
                </button>
              </div>
            </div>

            <div class="relative my-4 flex items-center justify-center">
              <div class="w-full border-t ${isDark ? 'border-slate-700' : 'border-slate-200'}"></div>
              <span class="absolute ${isDark ? 'bg-[#121829]' : 'bg-white'} px-2.5 text-[10px] font-semibold text-slate-400 uppercase">or enter credentials</span>
            </div>

            <!-- Inline Error/Success Box -->
            <div id="modalSigninAlert" class="hidden mb-3"></div>

            <form class="space-y-3.5" onsubmit="App.handlePublicAuthSubmit(event, 'signin')">
              <div>
                <label class="block text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'} mb-1">Work Email</label>
                <input id="modalSigninEmail" class="w-full text-xs rounded-xl border border-slate-200 focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] py-2.5 px-3 bg-white text-slate-800" value="alex.reed@sentirx.ai" required type="email">
              </div>
              <div>
                <div class="flex justify-between items-center mb-1">
                  <label class="block text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}">Password</label>
                  <button class="text-[11px] text-[#4f46e5] font-semibold hover:underline transition cursor-pointer" onclick="App.switchToAuthModal('forgot')" type="button" style="background: none; border: none; padding: 0;">Forgot?</button>
                </div>
                <input id="modalSigninPassword" class="w-full text-xs rounded-xl border border-slate-200 focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] py-2.5 px-3 bg-white text-slate-800" value="password123" placeholder="At least 6 characters" required type="password">
              </div>
              <button id="modalSigninSubmitBtn" class="w-full py-3 px-4 bg-gradient-to-r from-[#4f46e5] to-[#2563eb] hover:from-[#4338ca] hover:to-[#1d4ed8] text-white font-bold text-xs rounded-xl shadow-sm shadow-indigo-500/20 transition mt-2 cursor-pointer border-0" type="submit">
                Sign In to Workspace →
              </button>
            </form>
            <div class="mt-4 text-center text-xs text-slate-500">
              Don't have an account? 
              <button class="text-[#4f46e5] font-bold hover:underline ml-1 cursor-pointer" onclick="App.switchToAuthModal('signup')" style="background: none; border: none;">Sign Up Free</button>
            </div>
          </div>

          <!-- SIGN UP / REGISTER MODAL -->
          <div class="${isDark ? 'bg-[#121829] border-slate-700 text-slate-100' : 'bg-white border-slate-200'} w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl relative border ${this.authModalMode === 'signup' ? 'scale-100' : 'hidden scale-95'} transition-all duration-200" id="modal-signup">
            <button type="button" class="absolute top-5 right-5 bg-transparent border-0 text-slate-400 hover:text-slate-600 transition cursor-pointer" onclick="App.closeAuthModal()">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
            </button>
            <div class="mb-5 text-center">
              <div class="mx-auto w-11 h-11 mb-2.5 flex items-center justify-center rounded-2xl bg-indigo-50 text-[#4f46e5] font-bold border border-indigo-200 shadow-xs">
                <span class="material-symbols-outlined text-xl">person_add</span>
              </div>
              <h3 class="text-xl font-extrabold ${isDark ? 'text-white' : 'text-[#0F172A]'} tracking-tight">Create Workspace Account</h3>
              <p class="text-xs text-slate-500 mt-1">Set up your account to access team scheduling and sprint planning</p>
            </div>

            <!-- Inline Error/Success Box -->
            <div id="modalSignupAlert" class="hidden mb-3"></div>

            <form class="space-y-3" onsubmit="App.handlePublicAuthSubmit(event, 'signup')">
              <div>
                <label class="block text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'} mb-1">Full Name</label>
                <input id="modalSignupName" class="w-full text-xs rounded-xl border border-slate-200 focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] py-2.5 px-3 bg-white text-slate-800" placeholder="Sarah Jenkins" required type="text">
              </div>
              <div>
                <label class="block text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'} mb-1">Work Email</label>
                <input id="modalSignupEmail" class="w-full text-xs rounded-xl border border-slate-200 focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] py-2.5 px-3 bg-white text-slate-800" placeholder="sarah@company.com" required type="email">
              </div>
              <div>
                <label class="block text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'} mb-1">Team Role</label>
                <select id="signupRoleSelect" class="w-full text-xs rounded-xl border border-slate-200 focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] py-2.5 px-3 bg-white text-slate-800">
                  <option value="Manager">Engineering Manager / Founder</option>
                  <option value="Employee">Senior Developer / Squad Member</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'} mb-1">Password</label>
                <input id="modalSignupPassword" class="w-full text-xs rounded-xl border border-slate-200 focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] py-2.5 px-3 bg-white text-slate-800" placeholder="At least 6 characters" required type="password">
              </div>
              <button id="modalSignupSubmitBtn" class="w-full py-3 px-4 bg-gradient-to-r from-[#4f46e5] to-[#2563eb] hover:from-[#4338ca] hover:to-[#1d4ed8] text-white font-bold text-xs rounded-xl shadow-sm shadow-indigo-500/20 transition mt-2 cursor-pointer border-0" type="submit">
                Launch Free Workspace & Enter →
              </button>
            </form>

            <div class="mt-4 text-center text-xs text-slate-500">
              Already registered? 
              <button class="text-[#4f46e5] font-bold hover:underline ml-1 cursor-pointer" onclick="App.switchToAuthModal('signin')" style="background: none; border: none;">Sign In</button>
            </div>
          </div>

          <!-- FORGOT PASSWORD MODAL -->
          <div class="${isDark ? 'bg-[#121829] border-slate-700 text-slate-100' : 'bg-white border-slate-200'} w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl relative border ${this.authModalMode === 'forgot' ? 'scale-100' : 'hidden scale-95'} transition-all duration-200" id="modal-forgot">
            <button type="button" class="absolute top-5 right-5 bg-transparent border-0 text-slate-400 hover:text-slate-600 transition cursor-pointer" onclick="App.closeAuthModal()">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path></svg>
            </button>
            <div class="mb-5 text-center">
              <h3 class="text-xl font-extrabold ${isDark ? 'text-white' : 'text-[#0F172A]'} tracking-tight">Reset Password</h3>
              <p class="text-xs text-slate-500 mt-1">Enter your work email for recovery link</p>
            </div>
            <form class="space-y-4" onsubmit="App.handlePublicAuthSubmit(event, 'forgot')">
              <div>
                <label class="block text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'} mb-1">Work Email</label>
                <input class="w-full text-xs rounded-xl border border-slate-200 focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5] py-2.5 px-3 bg-white text-slate-800" placeholder="you@company.com" required type="email">
              </div>
              <button class="w-full py-2.5 px-4 bg-gradient-to-r from-[#4f46e5] to-[#2563eb] hover:from-[#4338ca] hover:to-[#1d4ed8] text-white font-bold text-xs rounded-xl shadow-xs transition cursor-pointer border-0" type="submit">
                Send Recovery Link
              </button>
            </form>
            <div class="mt-4 text-center text-xs text-slate-500">
              <button class="text-[#4f46e5] font-bold hover:underline cursor-pointer" onclick="App.switchToAuthModal('signin')" style="background: none; border: none;">Back to Sign In</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    // RENDER INTERNAL WORKSPACE SHELL
    const isAdmin = currentUser.role === 'Admin';
    const isEmployee = currentUser.role === 'Employee';

    document.getElementById('app').innerHTML = `
      <div class="app-container">
        ${this.isMobileSidebarOpen ? `<div class="workspace-sidebar-backdrop" onclick="App.closeMobileSidebar()"></div>` : ''}

        <!-- Clean Persistent & Collapsible Sidebar -->
        <aside class="sidebar ${this.isSidebarCollapsed ? 'collapsed' : ''} ${this.isMobileSidebarOpen ? 'mobile-open' : ''}">
          <div class="sidebar-header" style="justify-content: space-between;">
            <a href="${isAdmin ? '#admin' : isEmployee ? '#tasks' : '#home'}" class="brand-logo-container" onclick="App.closeMobileSidebar()">
              <div class="brand-icon">
                <span class="material-symbols-outlined" style="font-size: 18px;">hub</span>
              </div>
              <span class="brand-name">Sentirx<span> OS</span></span>
              <span class="brand-badge" style="${isAdmin ? 'background: #fef3c7; color: #92400e; border: 1px solid #fde68a;' : ''}">${isAdmin ? 'ADMIN' : isEmployee ? 'EMP' : 'MGR'}</span>
            </a>
            <button type="button" class="icon-btn sidebar-mobile-close" onclick="App.closeMobileSidebar()" aria-label="Close navigation menu" style="width: 30px; height: 30px;">
              <span class="material-symbols-outlined" style="font-size: 18px;">close</span>
            </button>
          </div>

          <!-- Dynamic Role-Based Navigation Links -->
          <nav class="sidebar-nav" onclick="if(event.target.closest('a.nav-link') && App.isMobileSidebarOpen) { App.closeMobileSidebar(); }">
            ${isAdmin ? `
              <!-- Admin View Navigation (Governance & Assignment) -->
              <span class="sidebar-section-title">Institutional Control</span>
              <a href="#admin" class="nav-link ${currentHash === '#admin' ? 'active' : ''}">
                <span class="material-symbols-outlined">admin_panel_settings</span>
                <span>Admin Control Center</span>
                <span class="nav-badge" style="background: #fef3c7; color: #92400e; font-size: 10px; font-weight: 800;">ADMIN</span>
              </a>
              <a href="#team-ops" class="nav-link ${currentHash === '#team-ops' ? 'active' : ''}">
                <span class="material-symbols-outlined">monitoring</span>
                <span>Team Progress & Health</span>
              </a>
              <a href="#allocation" class="nav-link ${currentHash === '#allocation' ? 'active' : ''}">
                <span class="material-symbols-outlined">manage_accounts</span>
                <span>Assign People & CP-SAT</span>
                <span class="nav-badge" style="background: var(--primary-light); color: var(--primary); font-size: 10px;">ASSIGN</span>
              </a>
              <a href="#directory" class="nav-link ${currentHash === '#directory' ? 'active' : ''}">
                <span class="material-symbols-outlined">badge</span>
                <span>Team Roster & Members</span>
              </a>
              <a href="#decisions" class="nav-link ${currentHash === '#decisions' ? 'active' : ''}">
                <span class="material-symbols-outlined">smart_toy</span>
                <span>Allocation Decisions</span>
                ${pendingCount > 0 ? `<span class="nav-badge">${pendingCount}</span>` : ''}
              </a>
              <a href="#planner" class="nav-link ${currentHash === '#planner' ? 'active' : ''}">
                <span class="material-symbols-outlined">psychology</span>
                <span>Customer AI Planner</span>
              </a>
              <a href="#board" class="nav-link ${currentHash === '#board' ? 'active' : ''}">
                <span class="material-symbols-outlined">view_kanban</span>
                <span>Task Board</span>
              </a>

              <span class="sidebar-section-title">Enterprise Operations</span>
              <a href="#home" class="nav-link ${currentHash === '#home' ? 'active' : ''}">
                <span class="material-symbols-outlined">dashboard</span>
                <span>Executive Cockpit</span>
              </a>
              <a href="#compensation" class="nav-link ${currentHash === '#compensation' ? 'active' : ''}">
                <span class="material-symbols-outlined">payments</span>
                <span>Compensation Advisor</span>
              </a>
              <a href="#timesheet" class="nav-link ${currentHash === '#timesheet' ? 'active' : ''}">
                <span class="material-symbols-outlined">timer</span>
                <span>Timesheet Approvals</span>
              </a>
              <a href="#audit" class="nav-link ${currentHash === '#audit' ? 'active' : ''}">
                <span class="material-symbols-outlined">history_edu</span>
                <span>Audit Ledger</span>
              </a>
              <a href="#settings" class="nav-link ${currentHash === '#settings' ? 'active' : ''}">
                <span class="material-symbols-outlined">tune</span>
                <span>System Configuration</span>
              </a>
              <a href="#benchmarks" class="nav-link ${currentHash === '#benchmarks' ? 'active' : ''}">
                <span class="material-symbols-outlined">speed</span>
                <span>Benchmarks & SLA</span>
              </a>
            ` : isEmployee ? `
              <!-- Employee View Navigation (Rich Daily Workflow, Career Growth & Customization) -->
              <span class="sidebar-section-title">Daily Execution</span>
              <a href="#tasks" class="nav-link ${currentHash === '#tasks' ? 'active' : ''}">
                <span class="material-symbols-outlined">assignment</span>
                <span>My Tasks & Workload</span>
                <span class="nav-badge" style="background: var(--primary-light); color: var(--primary); font-size: 10px;">DEV</span>
              </a>
              <a href="#board" class="nav-link ${currentHash === '#board' ? 'active' : ''}">
                <span class="material-symbols-outlined">view_kanban</span>
                <span>Sprint Task Board</span>
              </a>
              <a href="#timesheet" class="nav-link ${currentHash === '#timesheet' ? 'active' : ''}">
                <span class="material-symbols-outlined">timer</span>
                <span>Log Weekly Timesheet</span>
              </a>

              <span class="sidebar-section-title">Squad & Career Growth</span>
              <a href="#directory" class="nav-link ${currentHash === '#directory' ? 'active' : ''}">
                <span class="material-symbols-outlined">military_tech</span>
                <span>Team Leaderboard & Stars</span>
              </a>
              <a href="#skill-gaps" class="nav-link ${currentHash === '#skill-gaps' ? 'active' : ''}">
                <span class="material-symbols-outlined">radar</span>
                <span>My Skill Radar & Growth</span>
              </a>
              <a href="#leave" class="nav-link ${currentHash === '#leave' ? 'active' : ''}">
                <span class="material-symbols-outlined">event_available</span>
                <span>My Availability & Leave</span>
              </a>
              <a href="#compensation" class="nav-link ${currentHash === '#compensation' ? 'active' : ''}">
                <span class="material-symbols-outlined">payments</span>
                <span>Compensation & Equity</span>
              </a>

              <span class="sidebar-section-title">Workspace Settings</span>
              <a href="#profile?id=${currentUser.id || 'EMP-101'}" class="nav-link ${currentHash === '#profile' ? 'active' : ''}">
                <span class="material-symbols-outlined">person</span>
                <span>My Engineer Profile</span>
              </a>
              <a href="#settings" class="nav-link ${currentHash === '#settings' ? 'active' : ''}">
                <span class="material-symbols-outlined">tune</span>
                <span>Workspace Customization</span>
              </a>
            ` : `
              <!-- Manager View Navigation (Full Resource, Progress & Operations Control) -->
              <span class="sidebar-section-title">Core Operations</span>
              <a href="#home" class="nav-link ${currentHash === '#home' ? 'active' : ''}">
                <span class="material-symbols-outlined">dashboard</span>
                <span>Resource Dashboard</span>
              </a>
              <a href="#team-ops" class="nav-link ${currentHash === '#team-ops' ? 'active' : ''}">
                <span class="material-symbols-outlined">monitoring</span>
                <span>Team Progress & Health</span>
                ${(SentirxStore.state.employees || []).some(e => e.leaveStatus && e.leaveStatus.isOnLeave) ? `<span class="nav-badge" style="background: #fef2f2; color: #dc2626; border: 1px solid #fecaca;">${(SentirxStore.state.employees || []).filter(e => e.leaveStatus && e.leaveStatus.isOnLeave).length} Out</span>` : ''}
              </a>
              <a href="#decisions" class="nav-link ${currentHash === '#decisions' ? 'active' : ''}">
                <span class="material-symbols-outlined">smart_toy</span>
                <span>AI Allocation Decisions</span>
                ${pendingCount > 0 ? `<span class="nav-badge">${pendingCount}</span>` : ''}
              </a>
              <a href="#planner" class="nav-link ${currentHash === '#planner' ? 'active' : ''}">
                <span class="material-symbols-outlined">psychology</span>
                <span>Customer AI Planner</span>
                <span class="nav-badge" style="background: rgba(16, 185, 129, 0.15); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.3);">NEW</span>
              </a>
              <a href="#allocation" class="nav-link ${currentHash === '#allocation' ? 'active' : ''}">
                <span class="material-symbols-outlined">manage_accounts</span>
                <span>Team Allocation</span>
                <span class="nav-badge blue">CP-SAT</span>
              </a>

              <span class="sidebar-section-title">Squad Execution</span>
              <a href="#board" class="nav-link ${currentHash === '#board' ? 'active' : ''}">
                <span class="material-symbols-outlined">view_kanban</span>
                <span>Sprint Task Board</span>
              </a>
              <a href="#directory" class="nav-link ${currentHash === '#directory' ? 'active' : ''}">
                <span class="material-symbols-outlined">badge</span>
                <span>Team Directory & Skills</span>
              </a>
              <a href="#leave" class="nav-link ${currentHash === '#leave' ? 'active' : ''}">
                <span class="material-symbols-outlined">event_available</span>
                <span>Availability & Leave</span>
              </a>
              <a href="#timesheet" class="nav-link ${currentHash === '#timesheet' ? 'active' : ''}">
                <span class="material-symbols-outlined">timer</span>
                <span>Timesheet Approvals</span>
              </a>

              <span class="sidebar-section-title">Squad Intelligence</span>
              <a href="#analytics" class="nav-link ${currentHash === '#analytics' ? 'active' : ''}">
                <span class="material-symbols-outlined">insights</span>
                <span>Sprint Analytics</span>
              </a>
              <a href="#skill-gaps" class="nav-link ${currentHash === '#skill-gaps' ? 'active' : ''}">
                <span class="material-symbols-outlined">radar</span>
                <span>Skill Gap Radar</span>
              </a>
              <a href="#compensation" class="nav-link ${currentHash === '#compensation' ? 'active' : ''}">
                <span class="material-symbols-outlined">payments</span>
                <span>Compensation Advisor</span>
              </a>
              <a href="#reports" class="nav-link ${currentHash === '#reports' ? 'active' : ''}">
                <span class="material-symbols-outlined">summarize</span>
                <span>Executive Reports</span>
              </a>
            `}
          </nav>

          <!-- Sidebar Footer: Multi-Role Switcher (Manager vs Employee) -->
          <div class="sidebar-footer">
            <div class="user-profile-card" onclick="App.toggleRoleMenu()" title="Click to switch role">
              <img src="${currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}" class="user-avatar" alt="${currentUser.name}">
              <div class="user-info">
                <span class="user-name">${currentUser.name}</span>
                <span class="user-role-badge">${currentUser.role} Role ▾</span>
              </div>
            </div>

            <!-- Role Selector Dropdown -->
            ${this.isRoleMenuOpen ? `
              <div id="roleMenuDropdown" class="card" style="position: absolute; bottom: 65px; left: 12px; width: 224px; padding: 8px; z-index: 40; box-shadow: var(--shadow-xl); border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--surface-card);">
                <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; padding: 4px 8px;">
                  Switch Active Role
                </div>
                <div style="padding: 6px 8px; border-radius: 6px; font-size: 12.5px; font-weight: 500; cursor: pointer; display: flex; align-items: center; justify-content: space-between; ${currentUser.role === 'Admin' ? 'background: var(--primary-light); color: var(--primary); font-weight: 700;' : ''}"
                     onclick="SentirxStore.setRole('Admin'); App.isRoleMenuOpen = false;">
                  <span>👑 Admin View</span>
                  ${currentUser.role === 'Admin' ? '✓' : ''}
                </div>
                <div style="padding: 6px 8px; border-radius: 6px; font-size: 12.5px; font-weight: 500; cursor: pointer; display: flex; align-items: center; justify-content: space-between; ${currentUser.role === 'Manager' ? 'background: var(--primary-light); color: var(--primary); font-weight: 700;' : ''}"
                     onclick="SentirxStore.setRole('Manager'); App.isRoleMenuOpen = false;">
                  <span>👔 Manager View</span>
                  ${currentUser.role === 'Manager' ? '✓' : ''}
                </div>
                <div style="padding: 6px 8px; border-radius: 6px; font-size: 12.5px; font-weight: 500; cursor: pointer; display: flex; align-items: center; justify-content: space-between; ${currentUser.role === 'Employee' ? 'background: var(--primary-light); color: var(--primary); font-weight: 700;' : ''}"
                     onclick="SentirxStore.setRole('Employee'); App.isRoleMenuOpen = false;">
                  <span>💻 Employee View</span>
                  ${currentUser.role === 'Employee' ? '✓' : ''}
                </div>
                <div style="border-top: 1px solid var(--border); margin-top: 6px; padding-top: 6px;">
                  <div style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; padding: 2px 8px 4px;">Act As Squad Member</div>
                  <div style="max-height: 130px; overflow-y: auto; display: flex; flex-direction: column; gap: 2px;">
                    ${(SentirxStore.state.employees || []).map(emp => `
                      <div style="padding: 4px 8px; border-radius: 5px; font-size: 11.5px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; ${currentUser.id === emp.id ? 'background: var(--surface); font-weight: 700; color: var(--primary);' : 'color: var(--text-main);'}"
                           onclick="SentirxStore.switchPersona('${emp.id}'); App.isRoleMenuOpen = false;">
                        <span style="truncate">${emp.name}</span>
                        <span style="font-size: 10px; color: var(--text-muted);">${emp.accountRole || 'Employee'}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
                <div style="border-top: 1px solid var(--border); margin-top: 6px; padding-top: 4px;">
                  <a href="#landing" style="padding: 6px 8px; font-size: 12px; color: var(--primary); text-decoration: none; display: flex; align-items: center; gap: 6px;">
                    <span class="material-symbols-outlined" style="font-size: 14px;">public</span>
                    <span>Public Product Site</span>
                  </a>
                  <a href="javascript:void(0)" onclick="SentirxStore.logout()" style="padding: 6px 8px; font-size: 12px; color: var(--danger); text-decoration: none; display: flex; align-items: center; gap: 6px;">
                    <span class="material-symbols-outlined" style="font-size: 14px;">logout</span>
                    <span>Sign Out</span>
                  </a>
                </div>
              </div>
            ` : ''}
          </div>
        </aside>

        <!-- Main Wrapper Beside Sidebar -->
        <div class="main-wrapper">
          <!-- Top Navigation Bar (60px) -->
          <header class="topbar">
            <div class="topbar-left">
              <button id="sidebarHamburgerBtn" type="button" class="icon-btn" onclick="App.toggleSidebar()" title="Toggle Navigation Menu" aria-label="Toggle navigation menu" style="flex-shrink: 0;">
                <span class="material-symbols-outlined" style="font-size: 20px;">${this.isMobileSidebarOpen ? 'close' : this.isSidebarCollapsed ? 'menu' : 'menu_open'}</span>
              </button>
              <h2 class="page-title">${this.getPageTitle(currentHash)}</h2>
              <!-- Global Search Box (Desktop) -->
              <div class="search-box" onclick="App.toggleSearch()">
                <span class="material-symbols-outlined search-icon">search</span>
                <input type="text" placeholder="Search..." readonly>
                <span class="search-shortcut">⌘K</span>
              </div>
              <!-- Compact Search Icon Trigger (<= 1180px) -->
              <button id="searchIconTrigger" type="button" class="icon-btn search-icon-trigger" onclick="App.toggleSearch()" title="Search (⌘K)" aria-label="Search">
                <span class="material-symbols-outlined" style="font-size: 18px;">search</span>
              </button>
            </div>

            <!-- Topbar Right Actions -->
            <div class="topbar-right">
              <!-- Role-Aware Primary Action CTA -->
              ${isAdmin ? `
                <button class="btn btn-primary btn-sm" onclick="SentirxStore.openModal('addEmployeeModal')" style="display: inline-flex; align-items: center; gap: 6px; font-weight: 700; cursor: pointer;" title="Add New Team Member to Squad">
                  <span class="material-symbols-outlined" style="font-size: 16px;">person_add</span>
                  <span class="topbar-cta-label">Add Member</span>
                </button>
              ` : isEmployee ? `
                <button class="btn btn-primary btn-sm" onclick="SentirxStore.openModal('newTaskModal')" style="display: inline-flex; align-items: center; gap: 6px; font-weight: 700; cursor: pointer;" title="Log New Task or Deliverable">
                  <span class="material-symbols-outlined" style="font-size: 16px;">add_circle</span>
                  <span class="topbar-cta-label">Log Deliverable</span>
                </button>
              ` : `
                <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('requestLeaveModal', { defaultType: 'Sick Leave' })" style="display: inline-flex; align-items: center; gap: 5px; font-weight: 600; cursor: pointer;" title="Report Sick / Mark Employee Leave">
                  <span class="material-symbols-outlined" style="font-size: 16px; color: var(--danger);">sick</span>
                  <span class="topbar-cta-label">Sick / Leave</span>
                </button>
                <a href="#planner" class="btn btn-primary btn-sm" style="display: inline-flex; align-items: center; gap: 6px; font-weight: 700; text-decoration: none;" title="Open Customer Problem Planner">
                  <span class="material-symbols-outlined" style="font-size: 16px;">psychology</span>
                  <span class="topbar-cta-label">AI Planner</span>
                </a>
              `}
              <a href="#landing" class="icon-btn topbar-public-link" title="View Public Product Site" aria-label="View Public Product Site">
                <span class="material-symbols-outlined" style="font-size: 18px;">public</span>
              </a>

              <span class="status-indicator-pill">
                <span class="pulse-dot"></span>
                Engine Active
              </span>

              <!-- Theme Mode Switcher -->
              <button class="icon-btn" onclick="SentirxStore.toggleThemeMode()" title="Toggle Dark/Light Mode" aria-label="Toggle Dark/Light Mode">
                <span class="material-symbols-outlined" style="font-size: 18px;">${SentirxStore.state.themeMode === 'dark' ? 'light_mode' : 'dark_mode'}</span>
              </button>

              <!-- Notification Bell -->
              <button class="icon-btn" onclick="App.toggleNotifications()" title="Notifications" aria-label="Notifications">
                <span class="material-symbols-outlined">notifications</span>
                <span class="icon-badge"></span>
              </button>

              <!-- Notifications Dropdown Panel -->
              ${this.isNotifOpen ? `
                <div id="notifDropdownPanel" class="card" style="position: absolute; top: 56px; right: 20px; width: 340px; max-width: calc(100vw - 32px); padding: 16px; z-index: 40; box-shadow: var(--shadow-xl);">
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                    <span style="font-weight: 700; font-size: 14px;">Resource Alerts (${(notifications || []).length})</span>
                    <span style="font-size: 11px; color: var(--primary); cursor: pointer;" onclick="SentirxStore.showToast('All notifications marked read')">Mark read</span>
                  </div>
                  <div style="display: flex; flex-direction: column; gap: 8px;">
                    ${(notifications || []).map(n => `
                      <a href="${n.link}" style="padding: 10px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); text-decoration: none; color: inherit; display: block;"
                         onclick="App.isNotifOpen = false;">
                        <div style="font-size: 12.5px; font-weight: 600; color: var(--text-main);">${n.title}</div>
                        <div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">${n.time}</div>
                      </a>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <!-- User Header Avatar with Role Toggle -->
              <div style="position: relative;">
                <div id="topbarUserMenuBtn" style="display: flex; align-items: center; gap: 8px; cursor: pointer; padding: 4px 6px; border-radius: 8px;" onclick="App.toggleTopbarUserMenu()">
                  <img src="${(currentUser && currentUser.avatar) || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}" class="user-avatar" style="width: 32px; height: 32px;" alt="${(currentUser && currentUser.name) || 'User'}">
                  <div class="topbar-user-meta" style="display: flex; flex-direction: column; text-align: left; max-width: 128px;">
                    <span style="font-size: 12.5px; font-weight: 600; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${(currentUser && currentUser.name) || 'Alex Reed'}</span>
                    <span style="font-size: 11px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${(currentUser && currentUser.title) || 'Engineering Manager'} ▾</span>
                  </div>
                </div>

                ${this.isTopbarUserMenuOpen ? `
                  <div id="topbarUserDropdown" class="card" style="position: absolute; top: 48px; right: 0; width: 236px; padding: 10px; z-index: 50; box-shadow: var(--shadow-xl); border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--surface-card);">
                    <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; padding: 4px 8px;">
                      Active Role: ${(currentUser && currentUser.role) || 'Manager'}
                    </div>
                    <div style="padding: 8px; border-radius: 6px; font-size: 12.5px; font-weight: 500; cursor: pointer; display: flex; align-items: center; justify-content: space-between; ${(currentUser && currentUser.role === 'Admin') ? 'background: var(--primary-light); color: var(--primary); font-weight: 700;' : ''}"
                         onclick="SentirxStore.setRole('Admin'); App.isTopbarUserMenuOpen = false;">
                      <span>👑 Admin View</span>
                      ${(currentUser && currentUser.role === 'Admin') ? '✓' : ''}
                    </div>
                    <div style="padding: 8px; border-radius: 6px; font-size: 12.5px; font-weight: 500; cursor: pointer; display: flex; align-items: center; justify-content: space-between; ${(currentUser && currentUser.role === 'Manager') ? 'background: var(--primary-light); color: var(--primary); font-weight: 700;' : ''}"
                         onclick="SentirxStore.setRole('Manager'); App.isTopbarUserMenuOpen = false;">
                      <span>👔 Manager View</span>
                      ${(currentUser && currentUser.role === 'Manager') ? '✓' : ''}
                    </div>
                    <div style="padding: 8px; border-radius: 6px; font-size: 12.5px; font-weight: 500; cursor: pointer; display: flex; align-items: center; justify-content: space-between; ${(currentUser && currentUser.role === 'Employee') ? 'background: var(--primary-light); color: var(--primary); font-weight: 700;' : ''}"
                         onclick="SentirxStore.setRole('Employee'); App.isTopbarUserMenuOpen = false;">
                      <span>💻 Dev View</span>
                      ${(currentUser && currentUser.role === 'Employee') ? '✓' : ''}
                    </div>
                    <div style="border-top: 1px solid var(--border); margin-top: 6px; padding-top: 6px;">
                      <div style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; padding: 2px 8px 4px;">Act As Person</div>
                      <div style="max-height: 140px; overflow-y: auto; display: flex; flex-direction: column; gap: 2px;">
                        ${(SentirxStore.state.employees || []).map(emp => `
                          <div style="padding: 4px 8px; border-radius: 5px; font-size: 11.5px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; ${(currentUser && currentUser.id === emp.id) ? 'background: var(--surface); font-weight: 700; color: var(--primary);' : 'color: var(--text-main);'}"
                               onclick="SentirxStore.switchPersona('${emp.id}'); App.isTopbarUserMenuOpen = false;">
                            <span>${emp.name}</span>
                            <span style="font-size: 10px; color: var(--text-muted);">${emp.accountRole || 'Employee'}</span>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                    <div style="border-top: 1px solid var(--border); margin-top: 6px; padding-top: 6px;">
                      <a href="#landing" style="padding: 6px 8px; font-size: 12px; color: var(--primary); text-decoration: none; display: flex; align-items: center; gap: 6px; border-radius: 6px;" onclick="App.isTopbarUserMenuOpen = false;">
                        <span class="material-symbols-outlined" style="font-size: 16px;">public</span>
                        <span>Public Product Site</span>
                      </a>
                      <a href="javascript:void(0)" onclick="SentirxStore.logout(); App.isTopbarUserMenuOpen = false;" style="padding: 6px 8px; font-size: 12px; color: var(--danger); text-decoration: none; display: flex; align-items: center; gap: 6px; border-radius: 6px;">
                        <span class="material-symbols-outlined" style="font-size: 16px;">logout</span>
                        <span>Sign Out</span>
                      </a>
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>
          </header>

          <!-- Dynamic Page Content -->
          <main id="viewContainer"></main>
        </div>
      </div>

      <!-- Global Search Modal (⌘K) -->
      ${this.isSearchOpen ? `
        <div class="modal-backdrop active" onclick="if(event.target === this) App.toggleSearch()">
          <div class="modal-dialog" style="max-width: 560px; padding: 0;">
            <div style="padding: 14px 20px; border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 10px;">
              <span class="material-symbols-outlined" style="color: var(--text-subtle);">search</span>
              <input id="globalSearchInput" type="text" placeholder="Search engineers, allocations, tasks..." 
                     style="width: 100%; border: none; outline: none; font-size: 15px; font-family: inherit;" autofocus
                     oninput="App.handleSearchInput(this.value)">
              <button class="btn btn-ghost btn-sm" onclick="App.toggleSearch()">ESC</button>
            </div>
            <div id="searchResults" style="max-height: 360px; overflow-y: auto; padding: 12px 16px; display: flex; flex-direction: column; gap: 6px;">
              <div style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Quick Destinations</div>
              <a href="#home" class="nav-link" onclick="App.toggleSearch()"><span>Resource Dashboard</span></a>
              <a href="#team-ops" class="nav-link" onclick="App.toggleSearch()"><span>Team Progress, Health &amp; Sick Leave Control</span></a>
              <a href="#allocation" class="nav-link" onclick="App.toggleSearch()"><span>Team Allocation & Workload Optimization</span></a>
              <a href="#board" class="nav-link" onclick="App.toggleSearch()"><span>Task & Deliverable Board</span></a>
              <a href="#directory" class="nav-link" onclick="App.toggleSearch()"><span>Team Directory & Skills Matrix</span></a>
              <a href="#leave" class="nav-link" onclick="App.toggleSearch()"><span>Availability & Leave Calendar</span></a>
            </div>
          </div>
        </div>
      ` : ''}

      <!-- Modals Mount -->
      <div id="modalContainer">
        ${(window.Modals && window.Modals.render) ? window.Modals.render(SentirxStore.state) : ''}
      </div>

      <!-- Toast Notification Alert -->
      ${SentirxStore.state.toast ? `
        <div style="position: fixed; bottom: 24px; right: 24px; background: #0f172a; color: #ffffff; padding: 12px 20px; border-radius: 10px; font-size: 13.5px; font-weight: 500; box-shadow: var(--shadow-xl); z-index: 100; display: flex; align-items: center; gap: 10px; animation: star-pop 0.3s ease;">
          <span class="material-symbols-outlined" style="color: #60a5fa; font-size: 20px;">info</span>
          <span>${SentirxStore.state.toast}</span>
        </div>
      ` : ''}
    `;
  },

  toggleSearch() {
    this.isSearchOpen = !this.isSearchOpen;
    this.renderShell();
    Router.handleRoute();
    if (this.isSearchOpen) {
      setTimeout(() => {
        const inp = document.getElementById('globalSearchInput');
        if (inp) inp.focus();
      }, 50);
    }
  },

  toggleNotifications() {
    this.isNotifOpen = !this.isNotifOpen;
    this.renderShell();
    Router.handleRoute();
  },

  toggleRoleMenu() {
    this.isRoleMenuOpen = !this.isRoleMenuOpen;
    this.renderShell();
    Router.handleRoute();
  },

  toggleTopbarUserMenu() {
    this.isTopbarUserMenuOpen = !this.isTopbarUserMenuOpen;
    this.renderShell();
    Router.handleRoute();
  },

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    this.renderShell();
    Router.handleRoute();
  },

  toggleSidebar() {
    if (typeof window !== 'undefined' && window.innerWidth <= 1024) {
      this.isMobileSidebarOpen = !this.isMobileSidebarOpen;
    } else {
      this.isSidebarCollapsed = !this.isSidebarCollapsed;
    }
    this.renderShell();
    Router.handleRoute();
  },

  closeMobileSidebar() {
    if (this.isMobileSidebarOpen) {
      this.isMobileSidebarOpen = false;
      this.renderShell();
      Router.handleRoute();
    }
  },

  enterWorkspace(targetHash = null) {
    if (window.SentirxStore && SentirxStore.state.isAuthenticated) {
      const role = SentirxStore.state.currentUser?.role;
      const fallback = role === 'Admin' ? '#admin' : role === 'Employee' ? '#tasks' : '#home';
      window.location.hash = targetHash || fallback;
      return;
    }
    this.pendingWorkspaceHash = targetHash || null;
    if (window.SentirxStore && SentirxStore.showToast) {
      SentirxStore.showToast('Please sign in first to open the Sentirx OS Workspace.');
    }
    this.openAuthModal('signin');
  },

  togglePublicUserMenu() {
    this.isPublicUserMenuOpen = !this.isPublicUserMenuOpen;
    this.renderShell();
    Router.handleRoute();
  },

  closeAllOverlays() {
    this.isSearchOpen = false;
    this.isNotifOpen = false;
    this.isRoleMenuOpen = false;
    this.isTopbarUserMenuOpen = false;
    this.isMobileMenuOpen = false;
    this.isMobileSidebarOpen = false;
    this.isPublicUserMenuOpen = false;
    this.authModalMode = null;
    SentirxStore.closeModal();
    SentirxStore.closeDrawer();
    this.renderShell();
    Router.handleRoute();
  },

  getPageTitle(hash) {
    const titles = {
      '#admin': 'Admin Control Center',
      '#home': 'Resource Dashboard',
      '#team-ops': 'Team Progress & Health',
      '#planner': 'Customer AI Planner',
      '#allocation': 'Team Allocation',
      '#directory': 'Team Directory & Skills',
      '#profile': 'Engineer Profile',
      '#tasks': 'My Tasks & Workload',
      '#board': 'Sprint Task Board',
      '#decisions': 'Decision Inbox',
      '#leave': 'Availability & Leave',
      '#timesheet': 'Timesheet Approvals',
      '#settings': 'Workspace Settings',
      '#compensation': 'Compensation Advisor',
      '#invoices': 'Project Invoicing',
      '#analytics': 'Sprint Analytics',
      '#skill-gaps': 'Skill Gap Radar',
      '#audit': 'Audit Ledger',
      '#reports': 'Executive Reports',
      '#benchmarks': 'Benchmarks & SLA',
      '#review-status': 'Benchmarks & SLA'
    };
    return titles[hash] || 'Sentirx OS';
  },

  handleSearchInput(query) {
    const q = query.toLowerCase().trim();
    const container = document.getElementById('searchResults');
    if (!container) return;

    if (!q) {
      container.innerHTML = `
        <div style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Quick Destinations</div>
        <a href="#planner" class="nav-link" onclick="App.toggleSearch()"><span>Customer AI Planner & Auto-Assign</span></a>
        <a href="#home" class="nav-link" onclick="App.toggleSearch()"><span>Resource Dashboard</span></a>
        <a href="#allocation" class="nav-link" onclick="App.toggleSearch()"><span>Team Allocation & Workload Optimization</span></a>
        <a href="#compensation" class="nav-link" onclick="App.toggleSearch()"><span>Compensation Advisor (AI Review)</span></a>
        <a href="#invoices" class="nav-link" onclick="App.toggleSearch()"><span>Invoicing & Project Billing</span></a>
        <a href="#skill-gaps" class="nav-link" onclick="App.toggleSearch()"><span>Skill Gap & Squad Demand Radar</span></a>
        <a href="#settings" class="nav-link" onclick="App.toggleSearch()"><span>System Customization & Weights</span></a>
      `;
      return;
    }

    const { employees, tasks, projects, invoices, decisions, skillGaps } = SentirxStore.state;
    const matchedEmps = (employees || []).filter(e => e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q));
    const matchedTasks = (tasks || []).filter(t => t.title.toLowerCase().includes(q) || t.id.toLowerCase().includes(q));
    const matchedProjs = (projects || []).filter(p => p.name.toLowerCase().includes(q));
    const matchedInvs = (invoices || []).filter(i => (i.id && i.id.toLowerCase().includes(q)) || (i.milestone && i.milestone.toLowerCase().includes(q)) || (i.clientName && i.clientName.toLowerCase().includes(q)));
    const matchedDecs = (decisions || []).filter(d => (d.title && d.title.toLowerCase().includes(q)) || (d.type && d.type.toLowerCase().includes(q)));
    const matchedGaps = (skillGaps || []).filter(g => (g.skillName && g.skillName.toLowerCase().includes(q)));

    let html = '';
    if (matchedEmps.length > 0) {
      html += `<div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-top: 6px;">Engineers</div>`;
      matchedEmps.forEach(e => {
        html += `<a href="#profile?id=${e.id}" class="nav-link" onclick="App.toggleSearch()"><span>${e.name} (${e.role}) — ${e.loadPercentage}% load</span></a>`;
      });
    }

    if (matchedTasks.length > 0) {
      html += `<div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-top: 6px;">Tasks</div>`;
      matchedTasks.forEach(t => {
        html += `<a href="#board" class="nav-link" onclick="App.toggleSearch(); SentirxStore.openDrawer('taskDetailDrawer', { taskId: '${t.id}' });"><span>${t.id}: ${t.title} (${t.assigneeName})</span></a>`;
      });
    }

    if (matchedInvs.length > 0) {
      html += `<div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-top: 6px;">Invoices & Billing</div>`;
      matchedInvs.forEach(i => {
        html += `<a href="#invoices" class="nav-link" onclick="App.toggleSearch()"><span>${i.id}: ${i.milestone} (₹${Number(i.amount).toLocaleString()}) — ${i.status}</span></a>`;
      });
    }

    if (matchedDecs.length > 0) {
      html += `<div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-top: 6px;">Decision Inbox Proposals</div>`;
      matchedDecs.forEach(d => {
        html += `<a href="#decisions" class="nav-link" onclick="App.toggleSearch()"><span>${d.title} — ${d.status}</span></a>`;
      });
    }

    if (matchedGaps.length > 0) {
      html += `<div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-top: 6px;">Skill Demands</div>`;
      matchedGaps.forEach(g => {
        html += `<a href="#skill-gaps" class="nav-link" onclick="App.toggleSearch()"><span>${g.skillName} (${g.status})</span></a>`;
      });
    }

    if (matchedProjs.length > 0) {
      html += `<div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-top: 6px;">Projects</div>`;
      matchedProjs.forEach(p => {
        html += `<a href="#allocation" class="nav-link" onclick="App.toggleSearch()"><span>${p.name} (Active Allocation)</span></a>`;
      });
    }

    if (!html) {
      html = `<div style="padding: 12px; color: var(--text-muted); font-size: 13px;">No results found for "${query}".</div>`;
    }

    container.innerHTML = html;
  },

  openAuthModal(type = 'signin') {
    this.isMobileMenuOpen = false;
    this.authModalMode = type;
    this.renderShell();
    Router.handleRoute();
  },

  closeAuthModal() {
    this.authModalMode = null;
    this.renderShell();
    Router.handleRoute();
  },

  switchToAuthModal(type) {
    this.authModalMode = type;
    this.renderShell();
    Router.handleRoute();
  },

  async handlePublicAuthSubmit(event, type) {
    if (event) event.preventDefault();

    if (type === 'signin') {
      const emailInput = document.getElementById('modalSigninEmail');
      const passInput = document.getElementById('modalSigninPassword');
      const alertBox = document.getElementById('modalSigninAlert');
      const submitBtn = document.getElementById('modalSigninSubmitBtn');
      if (alertBox) {
        alertBox.classList.add('hidden');
        alertBox.innerHTML = '';
      }
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = 'Signing In...';
      }

      const email = emailInput ? emailInput.value.trim() : 'alex.reed@sentirx.ai';
      const password = passInput ? passInput.value : 'password123';

      try {
        await SentirxStore.login(email, password);
        this.closeAuthModal();
      } catch (err) {
        if (alertBox) {
          alertBox.classList.remove('hidden');
          alertBox.innerHTML = `
            <div class="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
              ${err.message || 'Invalid credentials. Please check your email and password.'}
            </div>
          `;
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerText = 'Sign In to Workspace →';
        }
      }
    } else if (type === 'signup') {
      const nameInput = document.getElementById('modalSignupName');
      const emailInput = document.getElementById('modalSignupEmail');
      const roleSelect = document.getElementById('signupRoleSelect');
      const passInput = document.getElementById('modalSignupPassword');
      const alertBox = document.getElementById('modalSignupAlert');
      const submitBtn = document.getElementById('modalSignupSubmitBtn');
      if (alertBox) {
        alertBox.classList.add('hidden');
        alertBox.innerHTML = '';
      }
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = 'Creating Workspace...';
      }

      const name = nameInput ? nameInput.value.trim() : 'Sarah Jenkins';
      const email = emailInput ? emailInput.value.trim() : 'sarah@sentirx.ai';
      const role = roleSelect ? roleSelect.value : 'Manager';
      const password = passInput ? passInput.value : 'password123';

      try {
        await SentirxStore.signup(name, email, role, password);
        this.closeAuthModal();
      } catch (err) {
        if (alertBox) {
          alertBox.classList.remove('hidden');
          alertBox.innerHTML = `
            <div class="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
              ${err.message || 'Registration could not be completed.'}
            </div>
          `;
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerText = 'Launch Free Workspace & Enter →';
        }
      }
    } else if (type === 'forgot') {
      this.closeAuthModal();
      SentirxStore.showToast('Recovery link sent! Please check your work email inbox.');
    }
  }

};

if (typeof globalThis !== 'undefined') {
  globalThis.App = window.App;
}
