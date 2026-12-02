// Sentirx OS - Client-Side Router & View Dispatcher

var Router = window.Router = {
  routes: {
    // Public Front End Pages
    '#landing': 'LandingView',
    '#ai-engine': 'PublicAiEngineView',
    '#features': 'PublicFeaturesView',
    '#why-choose': 'PublicWhyChooseView',
    '#squad-leaders': 'PublicSquadLeadersView',
    '#workflow': 'PublicWorkflowView',
    '#contact': 'PublicContactView',
    '#benchmarks': 'PublicBenchmarksView',
    '#review-status': 'PublicBenchmarksView',
    '#login': 'LoginView',
    '#register': 'LoginView',

    // Internal Workspace Routes
    '#admin': 'AdminView',
    '#home': 'HomeView',
    '#team-ops': 'TeamOpsView',
    '#planner': 'ProjectPlannerView',
    '#allocation': 'AllocationView',
    '#board': 'BoardView',
    '#tasks': 'MyTasksView',
    '#directory': 'DirectoryView',
    '#profile': 'ProfileView',
    '#decisions': 'DecisionsView',
    '#leave': 'LeaveView',
    '#timesheet': 'TimesheetView',
    '#settings': 'SettingsView',
    '#compensation': 'CompensationView',
    '#invoices': 'InvoicesView',
    '#analytics': 'AnalyticsView',
    '#skill-gaps': 'SkillGapsView',
    '#audit': 'AuditView',
    '#reports': 'ReportsView'
  },

  publicRoutes: [
    '#landing',
    '#ai-engine',
    '#features',
    '#why-choose',
    '#squad-leaders',
    '#workflow',
    '#contact',
    '#benchmarks',
    '#review-status',
    '#login',
    '#register'
  ],

  isPublicRoute(hash) {
    const cleanHash = (hash || '').split('?')[0];
    return this.publicRoutes.includes(cleanHash);
  },

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    if (!window.location.hash || window.location.hash === '#' || window.location.hash === '#/') {
      window.location.hash = '#landing';
    } else {
      this.handleRoute();
    }
  },

  handleRoute() {
    let hash = window.location.hash.split('?')[0] || '#landing';
    let viewName = this.routes[hash];
    
    if (!viewName) {
      // If unrecognized hash, redirect to landing
      window.location.hash = '#landing';
      hash = '#landing';
      viewName = this.routes['#landing'];
    }

    // Enforce login-first access for internal workspace routes (without calling notify() inside handleRoute)
    let isCurrentPublic = this.isPublicRoute(hash);
    if (!isCurrentPublic && window.SentirxStore && !SentirxStore.state.isAuthenticated) {
      if (window.App) {
        window.App.pendingWorkspaceHash = hash;
      }
      SentirxStore.state.toast = 'Please sign in first to open the Sentirx OS Workspace.';
      setTimeout(() => {
        if (window.SentirxStore && SentirxStore.state.toast === 'Please sign in first to open the Sentirx OS Workspace.') {
          SentirxStore.state.toast = null;
        }
      }, 3500);
      hash = '#login';
      viewName = this.routes['#login'];
      isCurrentPublic = true;
      if (window.location.hash !== '#login') {
        window.location.hash = '#login';
      }
    }

    // If shell needs re-rendering due to public vs workspace switch or missing container
    const isLastPublic = window.App ? window.App.lastRenderedShellType === 'public' : null;
    const hasViewContainer = !!document.getElementById('viewContainer');
    
    if (window.App && (isCurrentPublic !== isLastPublic || !hasViewContainer)) {
      window.App.renderShell();
    }
    
    // Update active nav links in both public header and internal sidebar
    document.querySelectorAll('.nav-link, .public-nav-link').forEach(link => {
      const linkHash = link.getAttribute('href');
      if (linkHash === hash) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Sync topbar breadcrumb title on every route change
    const pageTitleEl = document.querySelector('.topbar .page-title');
    if (pageTitleEl && window.App && window.App.getPageTitle) {
      pageTitleEl.textContent = window.App.getPageTitle(hash);
    }

    // Render the view
    const mainViewContainer = document.getElementById('viewContainer');
    if (mainViewContainer && window[viewName] && window[viewName].render) {
      mainViewContainer.innerHTML = window[viewName].render(SentirxStore.state);
      window.scrollTo(0, 0);
    }
  }
};

if (typeof globalThis !== 'undefined') {
  globalThis.Router = window.Router;
}
