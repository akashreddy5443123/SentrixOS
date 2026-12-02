// View: Employee Profile (Single Engineer / Manager View)

window.ProfileView = {
  render(state) {
    const hash = typeof window !== 'undefined' && window.location ? (window.location.hash || '') : '';
    const params = new URLSearchParams(hash.split('?')[1] || '');
    const empId = params.get('id') || state.selectedEmployeeId || 'EMP-101';
    const fallbackEmp = {
      id: 'EMP-101',
      name: 'Rahul Sharma',
      role: 'Senior Backend Engineer',
      department: 'Engineering',
      joiningDate: 'Jan 2023',
      initials: 'RS',
      stars: 4,
      loadPercentage: 75,
      performanceScore: 4.8,
      badges: ['CP-SAT Guru', 'Zero-Bug'],
      currentAllocations: [{ project: 'PRJ-101 E-Commerce', percentage: 75, role: 'Lead Backend' }],
      skills: [{ name: 'Python', score: 95, level: 'Expert' }, { name: 'Node.js', score: 90, level: 'Advanced' }]
    };
    const emp = (state.employees || []).find(e => e.id === empId || (empId === 'ADM-001' && (e.id === 'EMP-105' || (e.name && e.name.includes('Sarah'))))) || (state.employees && state.employees[0]) || fallbackEmp;
    const empInitials = emp.initials || (emp.name ? emp.name.slice(0, 2).toUpperCase() : 'EM');

    return `
      <div class="content-canvas">
        <!-- Back Navigation & Actions -->
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <button class="btn btn-ghost btn-sm" onclick="window.location.hash='#directory'">
              ← Back to Directory
            </button>
            <h1 style="font-size: 22px; font-weight: 700; color: var(--text-main); margin: 0;">Employee Profile</h1>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary btn-sm" onclick="SentirxStore.openModal('awardStarModal', { employeeId: '${emp.id}' })">
              ★ Award Star / Recognition
            </button>
            <button class="btn btn-primary btn-sm" onclick="SentirxStore.openModal('smartAssignModal', { employeeId: '${emp.id}' })">
              Adjust Workload Allocation
            </button>
          </div>
        </div>

        <!-- Header Profile Card -->
        <div class="card" style="padding: 24px;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 16px;">
            <div style="display: flex; gap: 16px; align-items: center;">
              <div class="brand-icon" style="width: 64px; height: 64px; font-size: 20px; font-weight: 700; background: var(--primary-light); color: var(--primary);">
                ${empInitials}
              </div>
              <div>
                <div style="display: flex; align-items: center; gap: 10px;">
                  <h2 style="font-size: 20px; font-weight: 700; margin: 0;">${emp.name}</h2>
                  <span class="star-badge" style="font-size: 13px;">★ ${emp.stars || 0} Stars</span>
                  ${emp.leaveStatus && emp.leaveStatus.isOnLeave ? `<span class="badge badge-danger">Medical Leave</span>` : `<span class="badge badge-success">Active</span>`}
                </div>
                <div style="font-size: 13px; color: var(--text-muted); margin-top: 4px;">
                  ${emp.role || 'Engineer'} · Department: ${emp.department || 'Engineering'} · Joined: ${emp.joiningDate || '2023'}
                </div>
                <div style="display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap;">
                  ${(emp.badges || []).map(b => `<span class="badge-tag">${b}</span>`).join('')}
                </div>
              </div>
            </div>

            <!-- Quick Metrics -->
            <div style="display: flex; gap: 16px;">
              <div style="text-align: right;">
                <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">CURRENT LOAD</div>
                <div style="font-size: 20px; font-weight: 800; color: ${(emp.loadPercentage || 0) > 85 ? 'var(--danger)' : 'var(--primary)'};">${emp.loadPercentage || 0}%</div>
                <div style="font-size: 11.5px; color: var(--text-muted);">Capacity: 40 hrs/wk</div>
              </div>
              <div style="text-align: right; border-left: 1px solid var(--border); padding-left: 16px;">
                <div style="font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">PERFORMANCE</div>
                <div style="font-size: 20px; font-weight: 800; color: var(--text-main);">★ ${emp.performanceScore || '4.8'}</div>
                <div style="font-size: 11.5px; color: var(--success); font-weight: 600;">Top 10% Rank</div>
              </div>
            </div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;" class="grid-cols-2">
          <!-- Left Column: Current Allocations & Skills -->
          <div style="display: flex; flex-direction: column; gap: 20px;">
            <!-- Current Work & Allocations -->
            <div class="card" style="padding: 20px;">
              <h3 style="font-size: 15px; font-weight: 700; margin: 0 0 14px 0;">Current Work & Allocations</h3>
              <div style="display: flex; flex-direction: column; gap: 12px;">
                ${(emp.currentAllocations || []).map(a => `
                  <div style="padding: 12px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                      <span style="font-weight: 600; font-size: 13.5px;">${a.project}</span>
                      <span class="badge badge-info">${a.percentage}% load</span>
                    </div>
                    <div style="font-size: 12px; color: var(--text-muted);">Role: ${a.role}</div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Technical Skills & Proficiency -->
            <div class="card" style="padding: 20px;">
              <h3 style="font-size: 15px; font-weight: 700; margin: 0 0 14px 0;">Technical Skills & Proficiency</h3>
              <div style="display: flex; flex-direction: column; gap: 12px;">
                ${(emp.skills || []).map(s => `
                  <div>
                    <div style="display: flex; justify-content: space-between; font-size: 12.5px; font-weight: 600; margin-bottom: 4px;">
                      <span>${s.name || s}</span>
                      <span style="color: var(--primary);">${s.score || 85}% (${s.level || 'Proficient'})</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width: ${s.score || 85}%;"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Right Column: Leave Calendar & Onboarding Checklist -->
          <div style="display: flex; flex-direction: column; gap: 20px;">
            <!-- Leave & Availability Widget -->
            <div class="card" style="padding: 20px;">
              <h3 style="font-size: 15px; font-weight: 700; margin: 0 0 14px 0;">Leave & Availability Schedule</h3>
              ${emp.leaveStatus && emp.leaveStatus.isOnLeave ? `
                <div style="padding: 14px; background: var(--danger-bg); border: 1px solid var(--danger-border); border-radius: var(--radius-md); margin-bottom: 12px;">
                  <div style="display: flex; align-items: center; gap: 8px; color: var(--danger); font-weight: 700; font-size: 13px;">
                    <span class="material-symbols-outlined" style="font-size: 18px;">event_busy</span>
                    ${emp.leaveStatus.leaveType}: ${emp.leaveStatus.dates}
                  </div>
                  <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">
                    Expected Return Date: ${emp.leaveStatus.returnDate}. Tasks during this window require replacement.
                  </div>
                </div>
              ` : `
                <div style="padding: 14px; background: var(--success-bg); border: 1px solid var(--success-border); border-radius: var(--radius-md); font-size: 13px; color: var(--success); font-weight: 600; margin-bottom: 12px;">
                  ✓ Available full-time with zero planned leaves this sprint.
                </div>
              `}
              <button class="btn btn-secondary btn-sm" onclick="window.location.hash='#leave'">
                View Full Team Leave Calendar →
              </button>
            </div>

            <!-- New Joiner Onboarding (Section 19 in Spec) -->
            <div class="card" style="padding: 20px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
                <h3 style="font-size: 15px; font-weight: 700; margin: 0;">Onboarding Checklist</h3>
                <span class="badge badge-success">100% Complete</span>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px; font-size: 13px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span class="material-symbols-outlined" style="color: var(--success); font-size: 18px;">check_circle</span>
                  <span>GitHub & AWS IAM Security Access Provisioned</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span class="material-symbols-outlined" style="color: var(--success); font-size: 18px;">check_circle</span>
                  <span>First Sprint Task Completed & Merged</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span class="material-symbols-outlined" style="color: var(--success); font-size: 18px;">check_circle</span>
                  <span>30-Day Check-in with Engineering Manager</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
